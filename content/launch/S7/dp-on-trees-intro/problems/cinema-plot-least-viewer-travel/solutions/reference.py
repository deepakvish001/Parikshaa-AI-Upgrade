import sys


def cinema_spot(n, parent, length, viewers, plot):
    # parent[i], length[i] for i = 2..n; viewers[i], plot[i] for i = 1..n.
    size = viewers[:]
    for v in range(n, 1, -1):
        size[parent[v]] += size[v]
    cost = [0] * (n + 1)
    for v in range(2, n + 1):
        cost[1] += size[v] * length[v]
    for v in range(2, n + 1):
        cost[v] = cost[parent[v]] + length[v] * (size[1] - 2 * size[v])  # viz: move
    best = 0
    for v in range(1, n + 1):
        if plot[v] == 1 and (best == 0 or cost[v] < cost[best]):
            best = v
    return best, cost[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    viewers = [0] + data[1:1 + n]
    plot = [0] + data[1 + n:1 + 2 * n]
    parent = [0, 0] + data[1 + 2 * n:3 * n]
    length = [0, 0] + data[3 * n:]
    print(*cinema_spot(n, parent, length, viewers, plot))


main()
