import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    g = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    seats = sorted(((g[i][j], i, j) for i in range(r) for j in range(c) if g[i][j] > 0), reverse=True)
    taken = set()
    total = 0
    for value, i, j in seats:
        if any((i + x, j + y) in taken for x in (-1, 1) for y in (-1, 1)):
            continue
        if any((i, j + a) in taken and (i, j + b) in taken for a, b in ((-2, -1), (-1, 1), (1, 2))):
            continue
        taken.add((i, j))
        total += value
    print(total)


main()
