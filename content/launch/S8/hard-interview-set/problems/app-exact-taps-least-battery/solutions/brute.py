import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    v, e, k = d[:3]
    edges = [d[3 + 3 * i: 6 + 3 * i] for i in range(e)]
    inf = float("inf")
    now = [0] + [inf] * (v - 1)
    for _ in range(k):
        new = [inf] * v
        for a, b, c in edges:
            new[b - 1] = min(new[b - 1], now[a - 1] + c)
        now = new
    print(-1 if now[-1] == inf else now[-1])


main()
