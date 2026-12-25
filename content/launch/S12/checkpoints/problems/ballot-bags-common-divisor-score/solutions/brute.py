import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n, limit, cost = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:]]
    best = [0]
    for end in range(1, n + 1):
        common = 0
        options = []
        for start in range(end - 1, max(0, end - limit) - 1, -1):
            common = gcd(common, a[start])
            options.append(best[start] + common - cost)
        best.append(max(options))
    print(best[n])


main()
