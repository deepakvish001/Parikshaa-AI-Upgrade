import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1:]
    total = 0
    for l in range(len(c)):
        for r in range(l, len(c)):
            if l == r or gcd(*c[l:r + 1]) > 1:
                total += 1
    print(total)


main()
