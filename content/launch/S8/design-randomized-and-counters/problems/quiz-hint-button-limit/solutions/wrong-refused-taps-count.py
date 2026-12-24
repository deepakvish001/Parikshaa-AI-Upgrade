import sys
from collections import deque


class HintLimit:
    def __init__(self, k, window):
        self.k = k
        self.window = window
        self.given = {}

    def tap(self, player, t):
        times = self.given.setdefault(player, deque())
        while times and times[0] <= t - self.window:
            times.popleft()
        ok = 1 if len(times) < self.k else 0
        times.append(t)
        return ok  # viz: tap


def main():
    data = iter(map(int, sys.stdin.read().split()))
    k, window, q = next(data), next(data), next(data)
    limit = HintLimit(k, window)
    out = []
    for _ in range(q):
        player = next(data)
        out.append(limit.tap(player, next(data)))
    print("\n".join(map(str, out)))


main()
