import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    for _ in range(q):
        l, r, u, d = next(data), next(data), next(data), next(data)
        part = a[l - 1:r]
        best = None
        for t in sorted(set(part)):
            cost = 0
            for x in part:
                cost += u * (t - x) if x < t else d * (x - t)
            if best is None or cost < best[1]:
                best = (t, cost)
        print(*best)


main()
