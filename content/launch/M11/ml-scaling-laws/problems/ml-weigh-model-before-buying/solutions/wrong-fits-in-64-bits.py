import sys
import numpy as np


def weigh_model(V, d, L, h, g, f, tied, s, D, p, b):
    V, d, L, h, g, f, s, D, p, b = np.array([V, d, L, h, g, f, s, D, p, b], dtype=np.int64)
    narrow = g * (d // h)
    layer = 2 * d * d + 2 * d * narrow + 3 * d * f
    used = L * layer + V * d
    count = V * d + L * (layer + 2 * d) + d
    if not tied:
        count += V * d
    flops = 3 * D * (2 * used + 4 * L * d * s)
    memory = count * (2 * p + 8)
    cache = 2 * L * narrow * s * b * p
    return count, flops, memory, cache


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        case = [int(x) for x in data[at:at + 11]]
        at += 11
        count, flops, memory, cache = weigh_model(*case)
        print(int(count), int(flops), int(memory), int(cache))


main()
