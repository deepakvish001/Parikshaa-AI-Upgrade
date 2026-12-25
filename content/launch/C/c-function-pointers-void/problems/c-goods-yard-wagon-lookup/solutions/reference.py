import sys
from bisect import bisect_left, bisect_right


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    wagons = sorted((-d[2 + 2 * i], d[3 + 2 * i], i + 1) for i in range(n))
    print(*[w[2] for w in wagons])
    keys = [(w[0], w[1]) for w in wagons]
    p = 2 + 2 * n
    for i in range(q):
        k = (-d[p + 2 * i], d[p + 2 * i + 1])
        lo = bisect_left(keys, k)
        c = bisect_right(keys, k) - lo
        print(f"{lo + 1} {c}" if c else "-1 0")


main()
