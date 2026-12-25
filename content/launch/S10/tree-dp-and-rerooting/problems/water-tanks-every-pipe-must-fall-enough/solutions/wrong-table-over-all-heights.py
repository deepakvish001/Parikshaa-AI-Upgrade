import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    a = data[1:n + 1]
    w = data[n + 1:2 * n + 1]
    p = data[2 * n + 1:3 * n]
    d = data[3 * n:4 * n - 1]
    deep = [0] * n
    for i in range(1, n):
        deep[i] = deep[p[i - 1] - 1] + d[i - 1]
    b = [a[i] + deep[i] for i in range(n)]
    levels = sorted(set(b))
    total = [None] * n
    for i in range(n - 1, -1, -1):
        row = total[i] or [0] * len(levels)
        total[i] = None
        best = None
        out = []
        for level, below in zip(levels, row):
            here = below + w[i] * abs(level - b[i])
            if best is None or here < best:
                best = here
            out.append(best)
        if i:
            q = p[i - 1] - 1
            total[q] = [x + y for x, y in zip(total[q], out)] if total[q] else out
    print(out[-1])


main()
