import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m = next(d), next(d)
    value = [0] + [next(d) for _ in range(n)]
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b = next(d), next(d)
        adj[a].append(b)
        adj[b].append(a)
    best = 0
    for start in range(1, n + 1):
        open_for = [0] * (n + 1)
        path = [start]
        used = 1 << start
        todo = [iter(adj[start])]
        open_for[start] = used
        while todo:
            for y in todo[-1]:
                if not used >> y & 1:
                    path.append(y)
                    used |= 1 << y
                    open_for[y] |= used
                    todo.append(iter(adj[y]))
                    break
            else:
                todo.pop()
                used &= ~(1 << path.pop())
        for mask in open_for:
            best = max(best, sum(value[i] for i in range(1, n + 1) if mask >> i & 1))
    print(best)


main()
