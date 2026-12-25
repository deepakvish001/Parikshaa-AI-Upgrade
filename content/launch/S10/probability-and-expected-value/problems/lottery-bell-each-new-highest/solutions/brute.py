import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    M = 998244353
    total = orders = 0
    for order in permutations(int(x) for x in data[1:]):
        top = 0
        for x in order:
            if x > top:
                top = x
                total += 1
        orders += 1
    print(total % M * pow(orders, M - 2, M) % M)


main()
