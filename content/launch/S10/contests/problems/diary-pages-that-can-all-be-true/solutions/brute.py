import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pages = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    total = 0
    for left in range(n):
        for right in range(left, n):
            m, r = pages[right]
            if any((r - r2) % math.gcd(m, m2) for m2, r2 in pages[left:right]):
                break
            total += 1
    print(total)


import math

main()
