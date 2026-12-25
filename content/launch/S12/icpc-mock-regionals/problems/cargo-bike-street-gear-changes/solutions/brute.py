import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ways = []
    for j in range(m):
        u, v, g, t = [int(x) for x in data[2 + 4 * j:6 + 4 * j]]
        ways.append((u, v, g, t))
        ways.append((v, u, g, t))
    inf = float("inf")
    best = [w[3] if w[0] == 1 else inf for w in ways]
    changed = True
    while changed:
        changed = False
        for i, (a, b, g, t) in enumerate(ways):
            if best[i] == inf:
                continue
            for j, (c, d, h, s) in enumerate(ways):
                if c == b and best[i] + abs(g - h) + s < best[j]:
                    best[j] = best[i] + abs(g - h) + s
                    changed = True
    ends = [best[i] for i, w in enumerate(ways) if w[1] == n]
    answer = min(ends, default=inf)
    print(-1 if answer == inf else answer)


main()
