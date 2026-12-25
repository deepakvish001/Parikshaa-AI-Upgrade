import asyncio
import os
import sys


class Torn(Exception):
    pass


async def run_day(q, rounds, w, shelve, report):
    async def helper():
        while True:
            book = await q.get()
            try:
                if book is None:
                    return
                await shelve(book)
            except Torn:
                pass
            finally:
                q.task_done()

    helpers = [asyncio.create_task(helper()) for _ in range(w)]
    for books in rounds:
        for book in books:
            q.put_nowait(book)
        await q.join()
        report()
    for task in helpers:
        task.cancel()
    await asyncio.gather(*helpers, return_exceptions=True)


class Counted(asyncio.Queue):
    def __init__(self):
        super().__init__()
        self.puts = 0
        self.marks = 0
        self.stops = 0

    def _put(self, item):
        self.puts += 1
        super()._put(item)

    def _get(self):
        item = super()._get()
        if item is None:
            self.stops += 1
        return item

    def task_done(self):
        self.marks += 1
        super().task_done()


async def drive(w, rounds):
    q = Counted()
    done = total = torn = busy = busiest = 0

    async def shelve(book):
        nonlocal done, total, torn, busy, busiest
        busy += 1
        busiest = max(busiest, busy)
        for _ in range(3 + abs(book) % 4):
            await asyncio.sleep(0)
        busy -= 1
        if book < 0:
            torn += 1
            raise Torn()
        done += 1
        total += book

    def report():
        print("shelved", done, "shelves", total, "torn", torn)

    job = asyncio.ensure_future(run_day(q, [list(r) for r in rounds], w, shelve, report))
    books = sum(len(r) for r in rounds)
    for _ in range(12 * books + 20 * (len(rounds) + w) + 200):
        if job.done():
            break
        await asyncio.sleep(0)
    if not job.done():
        print("STUCK")
        sys.stdout.flush()
        os._exit(0)
    job.result()
    left = len([t for t in asyncio.all_tasks() if t is not asyncio.current_task() and not t.done()])
    print("puts", q.puts, "marks", q.marks, "stops", q.stops)
    print("busy", busiest, "left", left)


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, b = data[0], data[1]
    p = 2
    rounds = []
    for _ in range(b):
        rounds.append(data[p + 1: p + 1 + data[p]])
        p += data[p] + 1
    asyncio.run(drive(w, rounds))


main()
