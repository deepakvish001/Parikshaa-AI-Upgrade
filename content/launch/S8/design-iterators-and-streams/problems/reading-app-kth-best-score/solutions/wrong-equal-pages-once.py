import sys
import heapq


class PrizeLine:
    def __init__(self, k):
        self.k = k
        self.best = []
        self.seen = set()

    def add(self, p):
        best = self.best
        if p not in self.seen:
            self.seen.add(p)
            heapq.heappush(best, p)
        out = 0
        if len(best) > self.k:
            out = heapq.heappop(best)
        line = best[0] if len(best) == self.k else -1  # viz: add
        return line


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    contest = PrizeLine(k)
    for x in data[2:2 + q]:
        print(contest.add(int(x)))


main()
