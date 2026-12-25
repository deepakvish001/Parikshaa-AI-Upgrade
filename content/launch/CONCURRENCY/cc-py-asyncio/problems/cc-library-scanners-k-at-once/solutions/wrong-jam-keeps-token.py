import asyncio
import os
import sys


class Jam(Exception):
    pass


async def scan_all(n, k, scan):
    free = asyncio.Semaphore(k)

    async def one(i):
        await free.acquire()
        try:
            code = await scan(i)
        except Jam:
            return -1
        free.release()
        return code

    return await asyncio.gather(*(one(i) for i in range(n)))


async def drive(n, k, books):
    now = 0
    peak = 0
    running = {}
    starts = [-1] * n

    async def scan(i):
        nonlocal peak
        d, j, c = books[i]
        starts[i] = now
        done = asyncio.Event()
        running[i] = (now + d, done)
        peak = max(peak, len(running))
        try:
            await done.wait()
        finally:
            running.pop(i, None)
        if j:
            raise Jam()
        return c

    job = asyncio.ensure_future(scan_all(n, k, scan))
    while True:
        for _ in range(20):
            await asyncio.sleep(0)
        if job.done():
            break
        if not running:
            print("STUCK")
            sys.stdout.flush()
            os._exit(0)
        now = min(end for end, _ in running.values())
        for i in sorted(running):
            if running[i][0] == now:
                running[i][1].set()
    codes = job.result()
    print("peak", peak)
    print(" ".join(["start"] + [str(x) for x in starts]))
    print(" ".join(["codes"] + [str(x) for x in codes]))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    books = [tuple(data[2 + 3 * i: 5 + 3 * i]) for i in range(n)]
    asyncio.run(drive(n, k, books))


main()
