import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget, k = data[:4]
    flights = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(m)]
    cost = {1: 0}
    hops = {1: 0}
    for used in range(1, k + 1):
        now = dict(cost)
        for u, v, w in flights:
            if u in cost and (v not in now or cost[u] + w < now[v]):
                now[v] = cost[u] + w
                hops[v] = used
        cost = now
    print(hops[n] if n in cost and cost[n] <= budget else -1)


main()
