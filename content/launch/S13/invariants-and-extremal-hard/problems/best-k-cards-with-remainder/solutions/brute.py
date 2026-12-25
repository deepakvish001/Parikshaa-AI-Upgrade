import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, m, want = data[:4]
    sums = [sum(c) for c in combinations(data[4:], k)]
    good = [s for s in sums if s % m == want]
    print(max(good) if good else "IMPOSSIBLE")


main()
