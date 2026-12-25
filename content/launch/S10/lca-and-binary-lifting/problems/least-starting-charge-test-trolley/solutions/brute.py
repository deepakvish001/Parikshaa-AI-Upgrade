import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    change = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    rest = data[max(2, 2 * n):]
    for t in range(q):
        u, v = int(rest[2 * t]), int(rest[2 * t + 1])
        up = [u]
        while up[-1] != 1:
            up.append(parent[up[-1]])
        down = [v]
        while down[-1] not in up:
            down.append(parent[down[-1]])
        top = down.pop()
        route = up[:up.index(top) + 1] + down[::-1]
        total = lowest = 0
        for a, b in zip(route, route[1:]):
            total += change[a if parent[a] == b else b]
            lowest = min(lowest, total)
        print(-lowest)


main()
