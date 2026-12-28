import sys
import numpy as np


def count_knobs(vocab, ctx, d, layers, heads, hidden, bias, tied):
    return [0] * 7


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for c in range(data[0]):
        print(*[int(v) for v in count_knobs(*data[1 + 8 * c:9 + 8 * c])])


main()
