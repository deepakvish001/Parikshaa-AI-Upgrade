import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    near = [[] for _ in range(n)]
    for k in range(n - 1):
        u, v, c = data[n + 1 + 3 * k:n + 4 + 3 * k]
        near[u - 1].append((v - 1, c))
        near[v - 1].append((u - 1, c))
    out = []
    for hub in range(n):
        order = [(hub, -1, 0)]
        for v, parent, cap in order:
            for to, c in near[v]:
                if to != parent:
                    order.append((to, v, c))
        total = a[:]
        gain = [0] * n
        for v, parent, cap in reversed(order[1:]):
            total[parent] += min(total[v], cap)
            up = total[v] - cap if total[v] > cap else min(gain[v], cap - total[v])
            gain[parent] = max(gain[parent], up)
        out.append(total[hub] + gain[hub])
    print(*out)


main()
