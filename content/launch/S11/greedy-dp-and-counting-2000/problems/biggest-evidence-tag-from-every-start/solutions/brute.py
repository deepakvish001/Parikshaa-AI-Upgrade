import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    total = 0
    for i in range(n - k + 1):
        best = max("".join(c) for c in combinations(s[i:], k))
        total += int(best)
    print(total % 1000000007)


main()
