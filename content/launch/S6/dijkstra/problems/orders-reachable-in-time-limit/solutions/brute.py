import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, limit = data[:4]
    lanes = [data[4 + 3 * i:7 + 3 * i] for i in range(m)]
    best = [10**18] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, w in lanes:
            if best[u] + w < best[v]:
                best[v] = best[u] + w
                changed = True
    print(sum(1 for p in data[4 + 3 * m:] if best[p] <= limit))


main()
