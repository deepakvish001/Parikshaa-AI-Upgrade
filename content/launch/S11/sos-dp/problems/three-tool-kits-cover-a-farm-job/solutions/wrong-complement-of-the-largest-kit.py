import sys
from operator import add


def spread(values, m):
    size = 1 << m
    for b in range(m):
        step = 1 << b
        if step * step < size:
            parts = [(slice(t, size, 2 * step), slice(t + step, size, 2 * step)) for t in range(step)]
        else:
            parts = [(slice(t, t + step), slice(t + step, t + 2 * step)) for t in range(0, size, 2 * step)]
        for low, high in parts:
            values[high] = list(map(add, values[high], values[low]))  # viz: add


def count_trios(m, a, r):
    size = 1 << m
    inside = [0] * size
    for x in a:
        inside[x] += 1
    spread(inside, m)
    signed = []
    for t in range(size):
        used = (1 << max(a).bit_length()) - 1
        c = inside[used & ~t]
        ways = c * (c - 1) * (c - 2) // 6
        signed.append(-ways if bin(t).count("1") & 1 else ways)
    spread(signed, m)
    return [signed[v] for v in r]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, m = data[:3]
    print(*count_trios(m, data[3:3 + n], data[3 + n:]))


main()
