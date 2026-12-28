import sys
import numpy as np


def duty_lists(seed, k, lo, hi):
    a = np.random.default_rng(seed)
    first = a.integers(lo, hi, size=k)
    b = np.random.default_rng(seed)
    again = b.integers(lo, hi, size=k)
    more = np.random.default_rng(seed).integers(lo, hi, size=k)
    return first, again, more


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        seed, k, lo, hi = (int(x) for x in data[at:at + 4])
        at += 4
        for numbers in duty_lists(seed, k, lo, hi):
            print(" ".join(str(int(x)) for x in numbers))


main()
