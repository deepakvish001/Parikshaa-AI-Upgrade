import sys


def table(a, k):
    # cost[s][v]: least total of exactly s gangs on the first v trees
    n = len(a)
    inf = float("inf")
    cost = [[inf] * (n + 1) for _ in range(k + 1)]
    cost[0][0] = 0
    for s in range(1, k + 1):
        for v in range(1, n + 1):
            kilos = 0
            for u in range(v - 1, -1, -1):
                kilos += a[u]
                cost[s][v] = min(cost[s][v], cost[s - 1][u] + kilos * kilos)
    return cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:2 + n]
    front = table(a, k)
    back = table(a[::-1], k)
    print(*[min(front[s][i] + back[k - s][n - i] for s in range(1, k)) for i in range(1, n)])


main()
