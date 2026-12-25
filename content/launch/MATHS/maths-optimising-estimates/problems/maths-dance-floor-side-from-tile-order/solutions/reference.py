import sys
from math import isqrt


def floor_side(n, k):
    top = 9 * len(str(isqrt(n)))
    for s in range(top, 0, -1):
        rest = n - k * s
        x = isqrt(rest) if rest > 0 else 0  # viz: guess
        if x > 0 and x * x == rest and sum(map(int, str(x))) == s:
            return x
    return -1


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        out.append(floor_side(int(data[1 + 2 * i]), int(data[2 + 2 * i])))
    print("\n".join(map(str, out)))


main()
