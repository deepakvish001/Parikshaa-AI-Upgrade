import sys
import numpy as np


def find_pair(n, room, ask):
    left = list(range(1, n + 1))
    while len(left) > 2:
        half = len(left) // 2
        if ask(left[:half]):
            left = left[:half]
        elif ask(left[half:]):
            left = left[half:]
        else:
            return left[half - 1:half + 1]
    return left


def make_ask(n, a, b):
    room = n // 2 + 1
    left = 2 * (n - 1).bit_length() + 3

    def ask(changes):
        nonlocal left
        loaded = set(int(c) for c in changes)
        if len(loaded) > room:
            print("Too many changes")
            sys.exit(0)
        if left == 0:
            print("Too many questions")
            sys.exit(0)
        left -= 1
        return a in loaded and b in loaded

    return room, ask


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        n, a, b = (int(z) for z in data[1 + 3 * k:4 + 3 * k])
        room, ask = make_ask(n, a, b)
        pair = sorted(int(c) for c in find_pair(n, room, ask))
        print(*pair)


main()
