import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    p = data[2:]
    best = 0
    for start in range(n):
        value = 1
        for end in range(start, n):
            value = value * p[end] // math.gcd(value, p[end])
            if value > limit:
                break
            best = max(best, end - start + 1)
    print(best)


import math

main()
