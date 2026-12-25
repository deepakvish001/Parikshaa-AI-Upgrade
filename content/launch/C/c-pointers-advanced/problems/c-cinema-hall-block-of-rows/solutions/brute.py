import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows, q = data[0], data[1]
    hall = [data[2 + 8 * r:10 + 8 * r] for r in range(rows)]
    pos = 2 + 8 * rows
    for _ in range(q):
        kind, h, left, w = data[pos:pos + 4]
        pos += 4
        if kind == 1:
            found, best = None, None
            for top in range(rows - h + 1):
                s = 0
                for r in range(top, top + h):
                    for c in range(left - 1, left - 1 + w):
                        s += hall[r][c]
                if best is None or s > best:
                    found, best = top + 1, s
            print(found, best)
        else:
            s = 0
            for r in data[pos:pos + h]:
                for c in range(left - 1, left - 1 + w):
                    s += hall[r - 1][c]
            pos += h
            print(s)


main()
