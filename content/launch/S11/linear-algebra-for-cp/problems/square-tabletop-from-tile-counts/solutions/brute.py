import sys
from math import isqrt


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    total = 0
    for mask in range(1, 1 << n):
        product = 1
        for i in range(n):
            if mask >> i & 1:
                product *= a[i]
        if isqrt(product) ** 2 == product:
            total += 1
    print(total % 1000000007)


main()
