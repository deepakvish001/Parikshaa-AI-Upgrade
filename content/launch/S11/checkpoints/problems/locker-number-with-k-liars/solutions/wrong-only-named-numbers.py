import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    top, n, k = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    low = sorted(x for t, x in pairs if t == 1)
    high = sorted(x for t, x in pairs if t == 2)
    out = {}
    for t, x in pairs:
        if t == 3:
            out[x] = out.get(x, 0) + 1
    from bisect import bisect_left, bisect_right
    seen = set()
    for _, x in pairs:
        seen.update(v for v in (x - 1, x, x + 1) if 1 <= v <= top)
    good = [v for v in seen if len(low) - bisect_right(low, v) + bisect_left(high, v) + out.get(v, 0) == k]
    print(len(good), min(good, default=0))


main()
