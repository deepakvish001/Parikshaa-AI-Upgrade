import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = d[2 + 2 * i], d[3 + 2 * i]
        adj[a].append(b)
        adj[b].append(a)
    is_open = [False] * (n + 1)
    at = 2 * n
    for _ in range(q):
        kind, x = d[at], d[at + 1]
        at += 2
        if kind == 1:
            is_open[x] = not is_open[x]
            continue
        total = 0
        stack = [(x, 0, 0)]
        while stack:
            y, parent, far = stack.pop()
            if is_open[y]:
                total += far * far
            for z in adj[y]:
                if z != parent:
                    stack.append((z, y, far + 1))
        print(total)


main()
