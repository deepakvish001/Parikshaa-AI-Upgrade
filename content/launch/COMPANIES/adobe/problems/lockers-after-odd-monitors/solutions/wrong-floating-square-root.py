import sys
from math import isqrt


def open_lockers(low, high):
    # Return how many lockers from low to high are open at the end.
    limits = [high, low - 1]
    total = 0
    for i, x in enumerate(limits):
        squares = int(x ** 0.5)
        doubles = int((x // 2) ** 0.5)
        total += (1 - 2 * i) * (squares + doubles)
    return total


def main():
    data = sys.stdin.read().split()
    out = []
    for t in range(int(data[0])):
        out.append(open_lockers(int(data[1 + 2 * t]), int(data[2 + 2 * t])))
    print("\n".join(map(str, out)))


main()
