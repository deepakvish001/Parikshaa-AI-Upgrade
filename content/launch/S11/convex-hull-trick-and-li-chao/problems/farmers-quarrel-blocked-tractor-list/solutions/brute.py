import sys


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, q = d[0], d[1]
    lines = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    out = []
    for _ in range(q):
        h, c = d[at], d[at + 1]
        skip = set(d[at + 2:at + 2 + c])
        at += 2 + c
        costs = [f + r * h for i, (f, r) in enumerate(lines, 1) if i not in skip]
        out.append(min(costs, default=-1))
    print(*out)


main()
