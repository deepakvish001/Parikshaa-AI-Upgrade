import asyncio
import os


class Undelivered(Exception):
    def __init__(self, code):
        super().__init__(code)
        self.code = code


async def run_round(n, deliver):
    tasks = [asyncio.ensure_future(deliver(i)) for i in range(n)]
    if not tasks:
        return []
    _, pending = await asyncio.wait(tasks, return_when=asyncio.FIRST_EXCEPTION)
    for task in pending:
        task.cancel()
    await asyncio.gather(*pending, return_exceptions=True)
    result = []
    for task in tasks:
        if task.cancelled():
            result.append(("stopped", 0))
        elif task.exception() is not None:
            result.append(("error", task.exception().code))
        else:
            result.append(("ok", task.result()))
    return result


async def run(jobs):
    out = [0]

    async def deliver(i):
        time, value, bad = jobs[i]
        out[0] += 1
        try:
            for _ in range(10 * time):
                await asyncio.sleep(0)
            if bad:
                raise Undelivered(value)
            return value
        finally:
            out[0] -= 1

    task = asyncio.ensure_future(run_round(len(jobs), deliver))
    for _ in range(20 * sum(t for t, _, _ in jobs) + 1000):
        if task.done():
            break
        await asyncio.sleep(0)
    else:
        print("STUCK", flush=True)
        os._exit(0)
    still_out = out[0]
    for kind, value in task.result():
        print(kind, value)
    print("bags out", still_out)


def main():
    n = int(input())
    jobs = [tuple(map(int, input().split())) for _ in range(n)]
    asyncio.run(run(jobs))


main()
