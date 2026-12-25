import sys
from math import isqrt


def floor_side(n, k):
    r = isqrt(n)
    for x in range(max(1, r - 1000), r + 1):
        if x * x + k * sum(map(int, str(x))) == n:
            return x
    return -1


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        out.append(floor_side(int(data[1 + 2 * i]), int(data[2 + 2 * i])))
    print("\n".join(map(str, out)))


main()
