import sys
from functools import cmp_to_key


def least_fine(t, w):
    # Exchange argument: order i should come before order j when t[i] * w[j] < t[j] * w[i], that is,
    # when t[i] / w[i] is smaller. Compare with cross products, never with divisions.
    def cmp(i, j):
        a, b = t[i] * w[j], t[j] * w[i]
        return -1 if a < b else (1 if a > b else 0)

    order = sorted(range(len(t)), key=cmp_to_key(cmp))
    clock = 0
    total = 0
    for i in order:
        clock += t[i]  # viz: clock
        total += w[i] * clock  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = [int(v) for v in data[1:1 + n]]
    w = [int(v) for v in data[1 + n:1 + 2 * n]]
    print(least_fine(t, w))


main()
