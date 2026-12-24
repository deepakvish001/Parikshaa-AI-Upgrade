import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    teams = d[1:n + 1]
    rest = d[n + 1:]
    roads = [rest[i:i + 3] for i in range(0, len(rest), 3)]
    best = None
    for free in range(-1, len(roads)):
        g = [[] for _ in range(n)]
        for i, (u, v, t) in enumerate(roads):
            w = 0 if i == free else t
            g[u - 1].append((v - 1, w))
            g[v - 1].append((u - 1, w))
        for s in range(n):
            total, stack = 0, [(s, -1, 0)]
            while stack:
                x, p, far = stack.pop()
                total += far * teams[x]
                for y, w in g[x]:
                    if y != p:
                        stack.append((y, x, far + w))
            if best is None or total < best:
                best = total
    print(best)


main()
