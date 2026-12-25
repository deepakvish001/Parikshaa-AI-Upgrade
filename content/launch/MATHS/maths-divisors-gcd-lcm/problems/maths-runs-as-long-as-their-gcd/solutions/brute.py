import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    total = 0
    for first in range(n):
        g = 0
        for last in range(first, n):
            g = gcd(g, a[last])
            if g == last - first + 1:
                total += 1
    print(total)


main()
