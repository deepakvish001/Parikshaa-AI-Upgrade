import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, limit, m = (int(x) for x in data[1 + 3 * i: 4 + 3 * i])
        full, left = limit // n, limit % n
        total = 0
        for k in range(1, (n if full else left) + 1):
            if n // gcd(n, k) >= m:
                total += full + (1 if k <= left else 0)
        print(total)


main()
