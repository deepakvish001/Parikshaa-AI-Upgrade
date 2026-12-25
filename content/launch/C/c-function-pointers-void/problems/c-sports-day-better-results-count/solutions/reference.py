import sys
from bisect import bisect_left, bisect_right


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    race = sorted((data[3 + 2 * i], data[4 + 2 * i]) for i in range(n))
    pos = 3 + 2 * n
    jump = sorted(-v for v in data[pos:pos + m])
    pos += m
    out = []
    for _ in range(q):
        kind = data[pos]
        if kind == 1:
            key = (data[pos + 1], data[pos + 2])
            pos += 3
            arr = race
        else:
            key = -data[pos + 1]
            pos += 2
            arr = jump
        first = bisect_left(arr, key)
        out.append("%d %d" % (first, bisect_right(arr, key) - first))
    print("\n".join(out))


main()
