import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, w))
    need = [0]

    def go(start, x, seen, total):
        for v, w in out[x]:
            if v == start:
                short = -(total + w)
                if short > 0:
                    need[0] = max(need[0], (short + len(seen) - 1) // len(seen))
            elif v > start and v not in seen:
                go(start, v, seen | {v}, total + w)

    for s in range(1, n + 1):
        go(s, s, {s}, 0)
    print(need[0])


main()
