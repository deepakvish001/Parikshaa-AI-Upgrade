import asyncio
import os
import sys


class Spoiled(Exception):
    pass


async def shoot(n, k, take, bell):
    entries = ["never"] * n
    if bell.is_set():
        return entries
    cameras = asyncio.Semaphore(k)

    async def one(i):
        async with cameras:
            entries[i] = "cut"
            try:
                entries[i] = await take(i)
            except Spoiled:
                entries[i] = "spoiled"

    tasks = [asyncio.create_task(one(i)) for i in range(n)]
    everything = asyncio.gather(*tasks, return_exceptions=True)
    ringing = asyncio.create_task(bell.wait())
    await asyncio.wait([everything, ringing], return_when=asyncio.FIRST_COMPLETED)
    if not everything.done():
        for i, task in enumerate(tasks):
            if entries[i] == "cut":
                task.cancel()
    ringing.cancel()
    await everything
    return entries


async def drive(n, k, t, shots):
    now = 0
    peak = 0
    busy = 0
    running = {}
    bell = asyncio.Event()
    if t == 0:
        bell.set()

    async def take(i):
        nonlocal peak, busy
        d, f, v = shots[i]
        done = asyncio.Event()
        running[i] = (now + d, done)
        busy += 1
        peak = max(peak, busy)
        try:
            await done.wait()
        finally:
            running.pop(i, None)
            await asyncio.sleep(0)
            await asyncio.sleep(0)
            busy -= 1
        if f:
            raise Spoiled()
        return v

    async def run():
        entries = await shoot(n, k, take, bell)
        return entries, busy, now

    job = asyncio.ensure_future(run())
    while True:
        for _ in range(20):
            await asyncio.sleep(0)
        if job.done():
            break
        if not running:
            print("STUCK")
            sys.stdout.flush()
            os._exit(0)
        first = min(end for end, _ in running.values())
        if t > 0 and not bell.is_set() and first > t:
            now = t
            bell.set()
            continue
        now = first
        for i in sorted(running):
            if running[i][0] == now:
                running[i][1].set()
    entries, still, end = job.result()
    print(" ".join(["entries"] + [str(x) for x in entries]))
    print("peak", peak)
    print("busy", still, "end", end)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[0], data[1], data[2]
    shots = [tuple(data[3 + 3 * i: 6 + 3 * i]) for i in range(n)]
    asyncio.run(drive(n, k, t, shots))


main()
