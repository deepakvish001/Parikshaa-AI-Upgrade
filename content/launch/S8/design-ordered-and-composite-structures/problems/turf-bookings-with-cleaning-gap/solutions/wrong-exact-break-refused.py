import sys
from bisect import bisect_left


class TurfDiary:
    def __init__(self, gap):
        self.gap = gap
        self.starts = []
        self.ends = []

    def book(self, start, end):
        at = bisect_left(self.starts, start)
        ok = 1
        if at < len(self.starts) and end + self.gap > self.starts[at]:
            ok = 0
        if at > 0 and self.ends[at - 1] + self.gap >= start:
            ok = 0
        if ok:
            self.starts.insert(at, start)
            self.ends.insert(at, end)
        return ok  # viz: book

    def cancel(self, start):
        at = bisect_left(self.starts, start)
        had = 0
        if at < len(self.starts) and self.starts[at] == start:
            del self.starts[at]
            del self.ends[at]
            had = 1
        return had  # viz: cancel


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    diary = TurfDiary(int(next(data)))
    out = []
    for _ in range(q):
        op = next(data)
        start = int(next(data))
        out.append(diary.book(start, int(next(data))) if op == "B" else diary.cancel(start))
    print("\n".join(map(str, out)))


main()
