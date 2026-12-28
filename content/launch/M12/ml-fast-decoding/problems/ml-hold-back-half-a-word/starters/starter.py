import sys
import numpy as np


def send_safely(pieces, stops):
    return [""] * (len(pieces) + 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        pieces = data[at:at + n]
        at += n
        stops = data[at:at + m]
        at += m
        out = send_safely(pieces, stops)
        print(*[len(s) for s in out])
        print("".join(out) or "(nothing)")


main()
