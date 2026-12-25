import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q = next(d), next(d)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b = next(d), next(d)
        adj[a].append(b)
        adj[b].append(a)
    reach = [-1] * (n + 1)
    for _ in range(q):
        kind, x = next(d), next(d)
        if kind == 1:
            reach[x] = next(d)
        elif kind == 2:
            reach[x] = -1
        else:
            found = 0
            stack = [(x, 0, 0)]
            while stack:
                y, parent, far = stack.pop()
                if reach[y] >= far:
                    found += 1
                for z in adj[y]:
                    if z != parent:
                        stack.append((z, y, far + 1))
            print(found)


main()
