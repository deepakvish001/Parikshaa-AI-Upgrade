import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:n + 1]]
    near = [[] for _ in range(n)]
    for i in range(n - 1):
        a, b = int(data[n + 1 + 2 * i]) - 1, int(data[n + 2 + 2 * i]) - 1
        near[a].append(b)
        near[b].append(a)
    out = []
    for s in range(n):
        order, up = [s], [-1] * n
        for x in order:
            for y in near[x]:
                if y != up[x]:
                    up[y] = x
                    order.append(y)
        took = [0] * n
        for x in reversed(order):
            sides = sorted((took[y] for y in near[x] if y != up[x]), reverse=True)
            if sides:
                took[x] = d[x] + max(t + i + 1 for i, t in enumerate(sides))
        out.append(took[s])
    print(*out)


main()
