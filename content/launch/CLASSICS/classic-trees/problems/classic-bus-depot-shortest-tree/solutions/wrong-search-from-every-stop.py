import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = data[1 + 2 * i], data[2 + 2 * i]
        near[u].append(v)
        near[v].append(u)
    reach = []
    for start in range(1, n + 1):
        far = [-1] * (n + 1)
        far[start] = 0
        order = [start]
        for x in order:
            for y in near[x]:
                if far[y] < 0:
                    far[y] = far[x] + 1
                    order.append(y)
        reach.append(far[order[-1]])
    low = min(reach)
    print(*[i + 1 for i in range(n) if reach[i] == low])


main()
