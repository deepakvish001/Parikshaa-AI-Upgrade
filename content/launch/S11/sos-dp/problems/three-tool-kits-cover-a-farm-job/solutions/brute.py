import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    kits = data[3:3 + n]
    print(*[sum(1 for x, y, z in combinations(kits, 3) if (x | y | z) & r == r) for r in data[3 + n:]])


main()
