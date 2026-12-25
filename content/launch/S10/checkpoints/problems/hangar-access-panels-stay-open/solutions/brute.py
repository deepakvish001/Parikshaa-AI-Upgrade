import sys
from itertools import permutations


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    d = [next(data) for _ in range(n)]
    panels = []
    for _ in range(m):
        w, k = next(data), next(data)
        panels.append((w, [next(data) - 1 for _ in range(k)]))
    best = None
    for order in permutations(range(n)):
        begin, finish, now = {}, {}, 0
        for x in order:
            begin[x] = now
            now += d[x]
            finish[x] = now
        total = 0
        for w, need in panels:
            total += w * (max(finish[x] for x in need) - min(begin[x] for x in need))
        if best is None or total < best:
            best = total
    print(best)


main()
