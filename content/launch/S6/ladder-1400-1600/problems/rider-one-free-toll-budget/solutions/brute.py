import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    road = [None, None] + [(data[2 * i - 2], data[2 * i - 1]) for i in range(2, n + 1)]
    costs = []
    for spot in range(1, n + 1):
        tolls = []
        at = spot
        while at != 1:
            p, t = road[at]
            tolls.append(t)
            at = p
        costs.append(sum(tolls) - max(tolls) if tolls else 0)
    costs.sort()
    print(costs[k - 1])


main()
