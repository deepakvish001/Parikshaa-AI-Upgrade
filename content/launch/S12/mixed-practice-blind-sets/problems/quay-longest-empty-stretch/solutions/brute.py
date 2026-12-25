import sys
from itertools import combinations


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for chosen in combinations(range(n), k):
        marks = (-1,) + chosen + (n,)
        total += max(marks[i + 1] - marks[i] - 1 for i in range(k + 1))
    print(total % 1000000007)


main()
