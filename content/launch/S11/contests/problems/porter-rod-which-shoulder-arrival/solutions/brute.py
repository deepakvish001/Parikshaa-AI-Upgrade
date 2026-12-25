import sys


def main():
    sys.setrecursionlimit(10000)
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    g = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(d[2 + 2 * i]), int(d[3 + 2 * i])
        g[u].append(v)
        g[v].append(u)
    seen = [set() for _ in range(n + 1)]
    used = [False] * (n + 1)

    def walk(u, p):
        used[u] = True
        seen[u].add(p)
        for v in g[u]:
            if not used[v]:
                walk(v, 1 - p)
        used[u] = False

    walk(1, 0)
    print("".join("B" if len(s) == 2 else ("R" if 1 in s else "L") for s in seen[1:]))


main()
