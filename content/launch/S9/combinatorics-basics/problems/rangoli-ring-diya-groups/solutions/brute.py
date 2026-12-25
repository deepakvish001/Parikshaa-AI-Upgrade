import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for j in range(data[0]):
        n, m, b = data[1 + 3 * j : 4 + 3 * j]
        total = 0
        for chosen in itertools.combinations(range(n), m):
            lit = set(chosen)
            groups = sum(1 for p in lit if (p - 1) % n not in lit)
            if m == n:
                groups = 1
            if groups == b:
                total += 1
        print(total % 1000000007)


import itertools

main()
