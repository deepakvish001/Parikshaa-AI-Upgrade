import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    loans = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    total = 0
    for pick in combinations(range(n), k):
        end = None
        for a, b in sorted(loans[i] for i in pick):
            if end is None or a > end + 1:
                total += 1
                end = b
            else:
                end = max(end, b)
    print(total % 1000000007)


main()
