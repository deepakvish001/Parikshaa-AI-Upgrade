import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    total = 0
    for team in itertools.combinations(a, k):
        g = math.gcd(*team)
        if g > 1 and all(g % d for d in range(2, int(g**0.5) + 1)):
            total += 1
    print(total % 1000000007)


import itertools
import math
main()
