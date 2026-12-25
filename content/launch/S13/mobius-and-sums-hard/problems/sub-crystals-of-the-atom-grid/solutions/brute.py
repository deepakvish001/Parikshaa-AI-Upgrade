import sys
from math import gcd


def main():
    n = int(sys.stdin.read())
    found = 0
    for a in range(1, n + 1):
        for b in range(1, n // a + 1):
            for c in range(1, n // (a * b) + 1):
                steps = gcd(gcd(a, b), c)
                for x in range(a):
                    for y in range(a):
                        for z in range(b):
                            if gcd(gcd(steps, x), gcd(y, z)) == 1:
                                found += 1
    print(found % (10**9 + 7))


main()
