import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, w))
    best = [n + 1]

    def go(start, x, seen, total):
        for v, w in out[x]:
            if v == start:
                if total + w < 0:
                    best[0] = min(best[0], len(seen))
            elif v > start and v not in seen:
                go(start, v, seen | {v}, total + w)

    for s in range(1, n + 1):
        go(s, s, {s}, 0)
    print(best[0] if best[0] <= n else -1)


main()
