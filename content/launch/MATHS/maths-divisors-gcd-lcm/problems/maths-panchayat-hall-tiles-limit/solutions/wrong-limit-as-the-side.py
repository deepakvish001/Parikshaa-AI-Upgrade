import sys


def fewest_tiles(a, b, m):
    g, rest = a, b
    while rest:
        g, rest = rest, g % rest
    side = min(g, m)
    return side, (a // side) * (b // side)


def main():
    a, b, m = map(int, sys.stdin.read().split())
    print(*fewest_tiles(a, b, m))


main()
