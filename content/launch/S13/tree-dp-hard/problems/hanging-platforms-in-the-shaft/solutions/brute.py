import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    depth = data[1:n + 1]
    rows = [data[n + 1 + 3 * i:n + 4 + 3 * i] for i in range(n - 1)]
    reach = sum(h for _, _, h in rows)
    left, right = min(depth) - reach, max(depth) + reach
    big = 10 ** 15
    cost = [{x: abs(x - depth[i]) for x in range(left, right + 1)} for i in range(n)]
    for i in range(n - 1, 0, -1):
        p, low, high = rows[i - 1]
        for x in range(left, right + 1):
            cost[p - 1][x] += min(cost[i].get(x + step, big) for step in range(low, high + 1))
    print(min(cost[0].values()))


main()
