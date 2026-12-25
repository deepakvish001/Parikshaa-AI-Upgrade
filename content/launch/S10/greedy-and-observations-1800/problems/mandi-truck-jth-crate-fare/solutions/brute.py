import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, j = d[:3]
    w = d[3:]
    totals = set()

    def split(rest, total):
        if not rest:
            totals.add(total)
            return
        first, others = rest[0], rest[1:]
        for mates in combinations(range(len(others)), k - 1):
            truck = sorted([first] + [others[i] for i in mates])
            left = [others[i] for i in range(len(others)) if i not in mates]
            split(left, total + truck[j - 1])

    split(w, 0)
    print(min(totals), max(totals))


main()
