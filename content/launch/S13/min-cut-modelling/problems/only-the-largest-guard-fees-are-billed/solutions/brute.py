import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = [data[3 + 4 * i:7 + 4 * i] for i in range(m)]
    best = None
    for mask in range(1 << (n - 2)):
        side = [None, True] + [bool(mask >> i & 1) for i in range(n - 2)] + [False]
        closed = [(p, c) for u, v, c, p in roads if side[u] and not side[v]]
        closed.sort(reverse=True)
        total = sum(c for _, c in closed) + sum(p for p, _ in closed[:k])
        if best is None or total < best:
            best = total
    print(best)


main()
