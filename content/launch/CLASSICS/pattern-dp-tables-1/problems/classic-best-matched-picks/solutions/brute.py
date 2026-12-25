import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    totals = []
    for k in range(1, min(n, m) + 1):
        for left in combinations(a, k):
            for right in combinations(b, k):
                totals.append(sum(x * y for x, y in zip(left, right)))
    print(max(totals))


main()
