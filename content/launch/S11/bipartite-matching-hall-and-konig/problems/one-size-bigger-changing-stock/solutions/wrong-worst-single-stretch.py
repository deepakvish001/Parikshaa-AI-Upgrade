import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    p = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    for _ in range(q):
        s, x, y = data[at:at + 3]
        at += 3
        p[s - 1], c[s - 1] = x, y
        best = run = 0
        for i in range(n):
            run = max(0, run - c[i]) + p[i] - c[i]
            here = run - (c[i + 1] if i + 1 < n else 0)
            if here > best:
                best = here
        print(best)


main()
