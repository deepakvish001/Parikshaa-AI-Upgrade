import asyncio
import os


SHARED = []


class TokenCounter:
    def __init__(self, board):
        if not SHARED:
            SHARED.append(asyncio.Lock())
        self.board = board
        self.lock = SHARED[0]

    async def take(self):
        async with self.lock:
            number = await self.board.read() + 1
            await self.board.write(number)
            return number


async def run(start, patients):
    busy = [0, 0]
    inside = [0] * len(start)
    boards = list(start)
    turn = [None]

    class Board:
        def __init__(self, dept):
            self.dept = dept

        async def read(self):
            reads, _ = turn_of[asyncio.current_task()]
            if inside[self.dept] == 0:
                busy[0] += 1
                busy[1] = max(busy[1], busy[0])
            inside[self.dept] += 1
            value = boards[self.dept]
            for _ in range(reads):
                await asyncio.sleep(0)
            return value

        async def write(self, x):
            _, writes = turn_of[asyncio.current_task()]
            for _ in range(writes):
                await asyncio.sleep(0)
            boards[self.dept] = x
            inside[self.dept] -= 1
            if inside[self.dept] == 0:
                busy[0] -= 1

    counters = [TokenCounter(Board(i)) for i in range(len(start))]
    turn_of = {}
    tasks = []
    for dept, reads, writes in patients:
        task = asyncio.ensure_future(counters[dept - 1].take())
        turn_of[task] = (reads, writes)
        tasks.append(task)
    limit = 2 * sum(r + w for _, r, w in patients) + 10 * len(patients) + 100
    for _ in range(limit):
        if all(t.done() for t in tasks):
            break
        await asyncio.sleep(0)
    else:
        print("STUCK", flush=True)
        os._exit(0)
    print(" ".join(str(t.result()) for t in tasks) or "-")
    print(*boards)
    print(busy[1])


def main():
    d, p = map(int, input().split())
    start = list(map(int, input().split()))
    patients = [tuple(map(int, input().split())) for _ in range(p)]
    asyncio.run(run(start, patients))


main()
