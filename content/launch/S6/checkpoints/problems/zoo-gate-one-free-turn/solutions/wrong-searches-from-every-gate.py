import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v, w = int(d[1 + 3 * i]), int(d[2 + 3 * i]), int(d[3 + 3 * i])
        adj[u].append((v, 0))
        adj[v].append((u, w))
    best = None
    for root in range(1, n + 1):
        total, top = 0, 0
        stack = [(root, 0)]
        while stack:
            x, p = stack.pop()
            for y, c in adj[x]:
                if y != p:
                    total += c
                    top = max(top, c)
                    stack.append((y, x))
        if best is None or total - top < best[0]:
            best = (total - top, root)
    print(best[1], best[0])


main()
