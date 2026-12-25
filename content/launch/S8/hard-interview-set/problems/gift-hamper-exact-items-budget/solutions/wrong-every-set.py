import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, lo, hi = d[:4]
    print(sum(1 for c in itertools.combinations(d[4:], k) if lo <= sum(c) <= hi))


import itertools
main()
