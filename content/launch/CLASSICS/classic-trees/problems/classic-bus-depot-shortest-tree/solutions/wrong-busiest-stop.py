import sys


def best_depots(n, edges):
    # edges is a list of pairs (u, v). Return the best stops in increasing order.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    degree = [len(x) for x in near]
    top = max(degree)
    return [v for v in range(1, n + 1) if degree[v] == top]
    layer = []
    remain = n
    while remain > 2:
        remain -= len(layer)
        following = []
        for v in layer:
            for u in near[v]:
                degree[u] -= 1  # viz: peel
                if degree[u] == 1:
                    following.append(u)
        layer = following
    return sorted(layer)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*best_depots(n, list(zip(data[1::2], data[2::2]))))


main()
