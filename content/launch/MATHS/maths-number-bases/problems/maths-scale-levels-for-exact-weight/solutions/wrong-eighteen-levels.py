import sys


def levels_needed(p, q, b):
    # Smallest n with p/q = m / b^n for a whole m, or -1.
    q //= math.gcd(p, q)
    levels = 0
    g = math.gcd(q, b)
    while g > 1:
        q //= g  # viz: cut
        levels += 1
        g = math.gcd(q, b)
    return levels if q == 1 and levels <= 18 else -1


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(levels_needed(int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])))


import math

main()
