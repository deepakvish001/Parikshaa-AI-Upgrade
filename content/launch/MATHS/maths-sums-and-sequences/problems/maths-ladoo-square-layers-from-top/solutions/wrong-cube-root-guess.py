import sys


def squares(x):
    return x * (x + 1) * (2 * x + 1) // 6


def ladoo_layers(total, a):
    # Return (layers, left): complete layers from side a, and ladoos left.
    before = squares(a - 1)
    low = max(0, int((3 * (total + before)) ** (1 / 3)) - (a - 1))
    left = total - (squares(a - 1 + low) - before)  # viz: fit
    return low, left


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*ladoo_layers(int(data[1 + 2 * i]), int(data[2 + 2 * i])))


main()
