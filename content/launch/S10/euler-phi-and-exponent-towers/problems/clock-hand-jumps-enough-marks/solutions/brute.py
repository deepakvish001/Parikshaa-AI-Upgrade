import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    lit = [n // gcd(n, k) for k in range(1, n + 1)]
    print(*[sum(1 for x in lit if x >= int(v)) for v in data[2:2 + q]])


main()
