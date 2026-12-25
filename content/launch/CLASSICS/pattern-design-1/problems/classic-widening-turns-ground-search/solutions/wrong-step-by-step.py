import sys


def main():
    r, c, sr, sc = map(int, sys.stdin.read().split())
    i, j = sr, sc
    di, dj = 0, 1
    side, used, sides = 1, 0, 0
    found = 1
    print(i, j)
    while found < r * c:
        i += di
        j += dj
        if 1 <= i <= r and 1 <= j <= c:
            print(i, j)
            found += 1
        used += 1
        if used == side:
            used = 0
            di, dj = dj, -di
            sides += 1
            if sides % 2 == 0:
                side += 1


main()
