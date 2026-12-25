import asyncio
import sys


class Camera:
    def __init__(self, studio, reel):
        self.studio = studio
        self.reel = reel

    async def __aenter__(self):
        self.handle = await self.studio.switch_on(self.reel)
        return self.handle

    async def __aexit__(self, kind, error, trace):
        await self.studio.switch_off(self.handle)


class Takes:
    def __init__(self, read):
        self.read = read
        self.over = False

    def __aiter__(self):
        return self

    async def __anext__(self):
        if not self.over:
            x = await self.read()
            if x == 0:
                x = await self.read()
            if x != -1:
                return x
            self.over = True
        raise StopAsyncIteration


class Stop(Exception):
    pass


class Studio:
    def __init__(self):
        self.on = set()

    async def switch_on(self, reel):
        await asyncio.sleep(0)
        self.on.add(1000 + reel)
        return 1000 + reel

    async def switch_off(self, handle):
        await asyncio.sleep(0)
        self.on.discard(handle)


async def check(studio, reel, stop, tape):
    used = 0

    async def read():
        nonlocal used
        await asyncio.sleep(0)
        if used >= len(tape):
            used += 1
            return -1
        used += 1
        return tape[used - 1]

    handle = None
    good = []
    how = "lost"
    try:
        async with Camera(studio, reel) as handle:
            takes = Takes(read)
            async for x in takes:
                good.append(x)
                if x == stop:
                    raise Stop()
                if len(good) > len(tape):
                    break
            for _ in range(2):
                try:
                    good.append(await takes.__anext__())
                except StopAsyncIteration:
                    pass
            how = "end"
    except Stop:
        how = "stop"
    return " ".join(["cam", str(handle)] + [str(x) for x in good] + ["reads", str(used), how])


async def drive(reels):
    studio = Studio()
    lines = await asyncio.gather(*(check(studio, r, s, t) for r, (s, t) in enumerate(reels)))
    for line in lines:
        print(line)
    print("cameras on", len(studio.on))


def main():
    data = list(map(int, sys.stdin.read().split()))
    p = 1
    reels = []
    for _ in range(data[0]):
        s, size = data[p], data[p + 1]
        reels.append((s, data[p + 2: p + 2 + size]))
        p += 2 + size
    asyncio.run(drive(reels))


main()
