import sys


def levels_needed(p, q, b):
    # Smallest n with p/q = m / b^n for a whole m, or -1.
    x = p / q
    levels = 0
    while x < 1e15:
        if abs(x - round(x)) < 1e-9:
            return levels
        x *= b
        levels += 1
    return -1


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(levels_needed(int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])))


import math

main()
