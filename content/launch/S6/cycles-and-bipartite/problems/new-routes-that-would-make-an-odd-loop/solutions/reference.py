import sys


def bad_new_routes(n, roads):
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    side = [-1] * (n + 1)
    total = 0
    for start in range(1, n + 1):
        if side[start] != -1:
            continue
        side[start] = 0
        group = [start]
        ones = 0
        for u in group:
            for v in adj[u]:
                if side[v] == -1:
                    side[v] = 1 - side[u]
                    ones += side[v]  # viz: paint
                    group.append(v)
                elif side[v] == side[u]:
                    return -1
        zeros = len(group) - ones
        total += zeros * (zeros - 1) // 2 + ones * (ones - 1) // 2
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(bad_new_routes(n, roads))


main()
