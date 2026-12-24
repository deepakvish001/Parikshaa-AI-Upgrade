import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    g = data[2:]
    best = 0
    for chosen in range(1 << (r * c)):
        total, ok = 0, True
        for cell in range(r * c):
            if not chosen >> cell & 1:
                continue
            i, j = divmod(cell, c)
            if g[cell] < 0:
                ok = False
                break
            total += g[cell]
            if j + 2 < c and chosen >> (cell + 1) & 1 and chosen >> (cell + 2) & 1:
                ok = False
                break
            if i + 1 < r:
                for nj in (j - 1, j + 1):
                    if 0 <= nj < c and chosen >> ((i + 1) * c + nj) & 1:
                        ok = False
        if ok and total > best:
            best = total
    print(best)


main()
