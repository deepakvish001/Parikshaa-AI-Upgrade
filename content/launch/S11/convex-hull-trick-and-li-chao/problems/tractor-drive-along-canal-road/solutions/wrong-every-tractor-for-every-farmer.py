import sys


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, q = d[0], d[1]
    tractors = [d[2 + 3 * i:5 + 3 * i] for i in range(n)]
    out = []
    for j in range(q):
        p, h = d[2 + 3 * n + 2 * j], d[3 + 3 * n + 2 * j]
        out.append(min(f + r * (h + abs(x - p)) for x, f, r in tractors))
    print(*out)


main()
