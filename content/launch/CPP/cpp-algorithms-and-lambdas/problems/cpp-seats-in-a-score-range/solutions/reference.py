import sys
from bisect import bisect_left, bisect_right


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    up = data[2:2 + n][::-1]
    out = []
    for i in range(q):
        lo, hi = data[2 + n + 2 * i], data[3 + n + 2 * i]
        a = bisect_left(up, lo)
        b = bisect_right(up, hi)
        out.append(f"{b - a} {n - b + 1}" if b > a else "0 0")
    print("\n".join(out))


main()
