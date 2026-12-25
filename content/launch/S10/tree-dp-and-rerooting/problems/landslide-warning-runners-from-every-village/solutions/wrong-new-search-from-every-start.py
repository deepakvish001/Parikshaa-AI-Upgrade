import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    near = [[] for _ in range(n)]
    for i in range(1, n):
        u, w = d[i] - 1, d[n + i - 1]
        near[u].append((i, w))
        near[i].append((u, w))
    answer = []
    for s in range(n):
        up = [-1] * n
        cost = [0] * n
        order = [s]
        for x in order:
            for y, w in near[x]:
                if y != up[x]:
                    up[y] = x
                    cost[y] = w
                    order.append(y)
        values = [[] for _ in range(n)]
        best = 0
        for x in reversed(order):
            values[x].sort(reverse=True)
            best = max((k + v for k, v in enumerate(values[x], 1)), default=0)
            if x != s:
                values[up[x]].append(cost[x] + best)
        answer.append(best)
    print(*answer)


main()
