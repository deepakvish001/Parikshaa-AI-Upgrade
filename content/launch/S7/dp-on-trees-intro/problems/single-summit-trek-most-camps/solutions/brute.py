import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[1:1 + n]
    near = [[] for _ in range(n)]
    for v in range(1, n):
        p = data[1 + n + v - 1] - 1
        near[p].append(v)
        near[v].append(p)
    best = 1
    for s in range(n):
        stack = [(s, -1, 1, False)]
        while stack:
            v, came, camps, falling = stack.pop()
            best = max(best, camps)
            for u in near[v]:
                if u == came or h[u] == h[v]:
                    continue
                if h[u] > h[v]:
                    if not falling:
                        stack.append((u, v, camps + 1, False))
                else:
                    stack.append((u, v, camps + 1, True))
    print(best)


main()
