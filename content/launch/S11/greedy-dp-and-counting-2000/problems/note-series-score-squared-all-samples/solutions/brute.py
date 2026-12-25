import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    total = 0
    for sample in combinations(data[2:], k):
        x = len(set(sample))
        total += x * x
    print(total % 1000000007)


main()
