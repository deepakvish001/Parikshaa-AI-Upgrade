import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, d = data[:2]
    groups = [0, 0, 0]
    for i in range(n):
        x, y = data[2 + 2 * i], data[3 + 2 * i]
        square = x * x + y * y
        straight = math.isqrt(square)
        if straight * straight < square:
            straight += 1
        if max(x, -x) + max(y, -y) <= d:
            groups[0] += 1
        elif straight <= d:
            groups[1] += 1
        else:
            groups[2] += 1
    print(*groups)


import math

main()
