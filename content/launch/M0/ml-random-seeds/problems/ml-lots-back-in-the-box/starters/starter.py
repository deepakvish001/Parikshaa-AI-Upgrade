import sys
import numpy as np


def draw_slips(n, k, put_back, seed):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, back, seed = (int(x) for x in data[at:at + 4])
        at += 4
        picks, different = draw_slips(n, k, back == 1, seed)
        print(" ".join(str(int(x)) for x in [len(picks), different, *picks]))


main()
