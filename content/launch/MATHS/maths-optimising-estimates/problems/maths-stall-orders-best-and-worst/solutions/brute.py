import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    totals = [sum(x * y for x, y in zip(chosen, b)) for chosen in permutations(a, m)]
    print(max(totals), min(totals))


main()
