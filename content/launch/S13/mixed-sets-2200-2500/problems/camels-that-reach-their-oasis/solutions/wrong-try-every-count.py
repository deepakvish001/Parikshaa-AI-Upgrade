import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    up = [0, 0] + data[2:n + 1]
    cap = [0] + data[n + 1:2 * n + 1]
    trips = []
    at = 2 * n + 1
    for _ in range(m):
        s, e, g = data[at:at + 3]
        at += 3
        road = [s]
        while road[-1] != e:
            road.append(up[road[-1]])
        trips.append((road, g))
    best = 0
    for pick in product(*[range(g + 1) for _, g in trips]):
        if sum(pick) <= best:
            continue
        used = [0] * (n + 1)
        for (road, _), k in zip(trips, pick):
            for v in road:
                used[v] += k
        if all(used[v] <= cap[v] for v in range(1, n + 1)):
            best = sum(pick)
    print(best)


main()
