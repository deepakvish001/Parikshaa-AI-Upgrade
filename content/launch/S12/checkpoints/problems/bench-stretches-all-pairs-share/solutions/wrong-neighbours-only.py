import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1:]
    total = 0
    for l in range(len(c)):
        for r in range(l, len(c)):
            if all(gcd(c[i], c[i + 1]) > 1 for i in range(l, r)):
                total += 1
    print(total)


main()
