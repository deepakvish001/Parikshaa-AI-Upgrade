import sys


def fewest_tiles(a, b, m):
    g, rest = a, b
    while rest:
        g, rest = rest, g % rest
    side = 1
    d = 1
    while d * d <= g:
        if g % d == 0:  # viz: try
            for s in (d, g // d):
                if side < s <= m:
                    side = s
        d += 1
    return side, (a // side) * (b // side)


def main():
    a, b, m = map(int, sys.stdin.read().split())
    print(*fewest_tiles(a, b, m))


main()
