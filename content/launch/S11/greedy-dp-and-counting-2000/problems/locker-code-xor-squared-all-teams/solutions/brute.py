import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    total = 0
    for team in combinations(data[2:], k):
        code = 0
        for x in team:
            code ^= x
        total += code * code
    print(total % 1000000007)


main()
