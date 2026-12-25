import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    posts = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    for _ in range(q):
        ax, ay, bx, by = d[at : at + 4]
        at += 4
        values = [(bx - ax) * (y - ay) - (by - ay) * (x - ax) for x, y in posts]
        print(sum(v > 0 for v in values), sum(v < 0 for v in values))


main()
