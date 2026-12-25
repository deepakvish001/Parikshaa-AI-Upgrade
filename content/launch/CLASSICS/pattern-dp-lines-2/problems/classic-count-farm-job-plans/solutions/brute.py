import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, g, p = data[:3]
    needs = data[3:3 + n]
    earns = data[3 + n:3 + 2 * n]
    total = 0
    for size in range(n + 1):
        for chosen in combinations(range(n), size):
            if sum(needs[i] for i in chosen) <= g and sum(earns[i] for i in chosen) >= p:
                total += 1
    print(total % 1000000007)


main()
