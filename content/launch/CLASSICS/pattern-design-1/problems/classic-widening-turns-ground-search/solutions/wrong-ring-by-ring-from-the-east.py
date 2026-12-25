import sys


def main():
    r, c, sr, sc = map(int, sys.stdin.read().split())
    tiles = [(x, y) for x in range(1, r + 1) for y in range(1, c + 1)]

    def key(t):
        a, b = t[0] - sr, t[1] - sc
        angle = math.atan2(a, b) % (2 * math.pi)
        return (max(abs(a), abs(b)), angle)

    for x, y in sorted(tiles, key=key):
        print(x, y)


import math
main()
