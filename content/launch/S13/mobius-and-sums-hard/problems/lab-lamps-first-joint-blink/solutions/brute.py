import sys
from math import gcd


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit = data[0], data[1]
    a = data[2:2 + n]
    pairs = 0
    for i in range(n):
        for j in range(i):
            if a[i] // gcd(a[i], a[j]) * a[j] <= limit:
                pairs += 1
    print(pairs)


main()
