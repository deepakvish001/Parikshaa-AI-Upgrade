import sys
from math import gcd


def solo_seconds(T, period):
    k = len(period)
    lcm = [1] * (1 << k)
    size = [0] * (1 << k)
    total = 0
    for mask in range(1, 1 << k):
        low = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        size[mask] = size[rest] + 1
        value = lcm[rest] // gcd(lcm[rest], period[low]) * period[low]
        lcm[mask] = min(value, T + 1)
        weight = size[mask] if size[mask] % 2 == 1 else -size[mask]
        total += weight * (T // lcm[mask])  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    k, T = int(data[0]), int(data[1])
    period = [int(x) for x in data[2:2 + k]]
    print(solo_seconds(T, period))


main()
