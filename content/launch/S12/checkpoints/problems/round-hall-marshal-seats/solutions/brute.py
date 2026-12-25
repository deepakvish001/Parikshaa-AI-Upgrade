import sys
from itertools import combinations


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    total = 0
    for seats in combinations(range(n), k):
        ok = True
        for i in range(k):
            gap = (seats[(i + 1) % k] - seats[i] - 1) % n
            if gap < a or gap > b:
                ok = False
                break
        total += ok
    print(total % 1000000007)


main()
