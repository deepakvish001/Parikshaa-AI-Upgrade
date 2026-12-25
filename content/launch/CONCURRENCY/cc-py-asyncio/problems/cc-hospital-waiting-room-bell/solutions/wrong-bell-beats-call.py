import asyncio
import os


async def wait_turn(called, bell):
    tasks = [asyncio.ensure_future(called.wait()), asyncio.ensure_future(bell.wait())]
    _, pending = await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
    for task in pending:
        task.cancel()
    await asyncio.gather(*pending, return_exceptions=True)
    return not bell.is_set()


class Watched(asyncio.Event):
    def __init__(self):
        super().__init__()
        self.waiting = 0

    async def wait(self):
        self.waiting += 1
        try:
            return await super().wait()
        finally:
            self.waiting -= 1


async def settle():
    for _ in range(12):
        await asyncio.sleep(0)


async def run(ward, w, moments):
    n = len(ward)
    called = [Watched() for _ in range(n)]
    bells = [Watched() for _ in range(w)]
    tasks = [asyncio.ensure_future(wait_turn(called[i], bells[ward[i] - 1])) for i in range(n)]
    here = list(range(n))

    def leave():
        gone = []
        for i in here[:]:
            if tasks[i].done():
                gone.append(f"{i + 1}:{'seen' if tasks[i].result() else 'home'}")
                here.remove(i)
        return " ".join(gone) or "-"

    await settle()
    early = leave()
    for moment in moments:
        for kind, x in moment:
            (called if kind == 1 else bells)[x - 1].set()
        await settle()
        line = leave()
        if early != "-":
            line = early if line == "-" else early + " " + line
            early = "-"
        print(line)
    if early != "-":
        print(early)
    forgotten = sum(called[i].waiting for i in range(n) if i not in here)
    for b in range(w):
        inside = sum(1 for i in here if ward[i] == b + 1)
        forgotten += max(0, bells[b].waiting - inside)
    print("forgotten", forgotten)
    print("waiting", len(here))
    for bell in bells:
        bell.set()
    await settle()
    if not all(t.done() for t in tasks):
        print("STUCK", flush=True)
        os._exit(0)


def main():
    n, w, m = map(int, input().split())
    ward = list(map(int, input().split()))
    moments = []
    for _ in range(m):
        a = list(map(int, input().split()))[1:]
        moments.append(list(zip(a[::2], a[1::2])))
    asyncio.run(run(ward, w, moments))


main()
