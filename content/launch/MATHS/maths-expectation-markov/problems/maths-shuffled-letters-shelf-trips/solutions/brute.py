import sys
from itertools import permutations
from math import gcd


def main():
    data = sys.stdin.read().split()
    v = data[1:]
    total = orders = 0
    for order in permutations(v):
        walks = 1
        for i in range(1, len(order)):
            if order[i] != order[i - 1]:
                walks += 1
        total += walks
        orders += 1
    g = gcd(total, orders)
    print(total // g, orders // g)


main()
