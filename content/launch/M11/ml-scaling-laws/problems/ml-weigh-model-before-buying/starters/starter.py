import sys
import numpy as np


def weigh_model(V, d, L, h, g, f, tied, s, D, p, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        case = [int(x) for x in data[at:at + 11]]
        at += 11
        count, flops, memory, cache = weigh_model(*case)
        print(int(count), int(flops), int(memory), int(cache))


main()
