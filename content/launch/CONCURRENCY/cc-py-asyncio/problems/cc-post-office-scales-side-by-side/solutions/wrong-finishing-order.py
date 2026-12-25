import asyncio
import os


async def weigh_all(n, weigh):
    result = []
    for next_done in asyncio.as_completed([asyncio.ensure_future(weigh(i)) for i in range(n)]):
        result.append(await next_done)
    return result


async def finish(coro, limit):
    task = asyncio.ensure_future(coro)
    for _ in range(limit):
        if task.done():
            return task.result()
        await asyncio.sleep(0)
    print("STUCK", flush=True)
    os._exit(0)


async def run(items):
    finished = []
    busy = [0, 0]

    async def weigh(i):
        busy[0] += 1
        busy[1] = max(busy[1], busy[0])
        for _ in range(items[i][1]):
            await asyncio.sleep(0)
        busy[0] -= 1
        finished.append(i)
        return items[i][0]

    limit = sum(t for _, t in items) + 10 * len(items) + 100
    weights = await finish(weigh_all(len(items), weigh), limit)
    print(" ".join(map(str, weights)) or "-")
    print(" ".join(map(str, finished)) or "-")
    print(busy[1])


def main():
    n = int(input())
    items = [tuple(map(int, input().split())) for _ in range(n)]
    asyncio.run(run(items))


main()
