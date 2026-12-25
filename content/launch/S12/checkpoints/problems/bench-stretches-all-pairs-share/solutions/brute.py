import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    c = data[1:]
    total = 0
    for l in range(len(c)):
        for r in range(l, len(c)):
            if all(gcd(c[i], c[j]) > 1 for i in range(l, r + 1) for j in range(i + 1, r + 1)):
                total += 1
    print(total)


main()
