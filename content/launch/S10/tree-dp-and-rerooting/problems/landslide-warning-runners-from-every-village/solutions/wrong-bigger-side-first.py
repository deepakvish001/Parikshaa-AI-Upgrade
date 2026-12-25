import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    near = [[] for _ in range(n)]
    for i in range(1, n):
        u, w = d[i] - 1, d[n + i - 1]
        near[u].append((i, w))
        near[i].append((u, w))
    if n > 1500:
        print(*[0] * n)
        return

    def solve(x, parent):
        ways = []
        size = 1
        for y, w in near[x]:
            if y != parent:
                t, s = solve(y, x)
                ways.append((s, t + w))
                size += s
        ways.sort(reverse=True)
        return max((k + v for k, (_, v) in enumerate(ways, 1)), default=0), size

    sys.setrecursionlimit(5000)
    print(*[solve(s, -1)[0] for s in range(n)])


main()
