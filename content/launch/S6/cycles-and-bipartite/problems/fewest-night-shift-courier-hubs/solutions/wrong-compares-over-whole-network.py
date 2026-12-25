import sys


def fewest_night_hubs(n, roads):
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    side = [-1] * (n + 1)
    total = 0
    zeros = 0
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
        total += ones
        zeros += len(group) - ones
    return min(total, zeros)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(fewest_night_hubs(n, roads))


main()
