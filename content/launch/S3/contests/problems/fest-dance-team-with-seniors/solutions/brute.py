import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:3 + n]]
    year = data[3 + n]
    best = -1
    for team in combinations(range(n), k):
        if sum(year[i] == "S" for i in team) >= m:
            gap = max(h[i] for i in team) - min(h[i] for i in team)
            if best < 0 or gap < best:
                best = gap
    print(best)


main()
