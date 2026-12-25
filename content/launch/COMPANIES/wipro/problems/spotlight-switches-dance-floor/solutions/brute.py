import sys


def main():
    data = sys.stdin.read().split()
    r, c, t = int(data[0]), int(data[1]), int(data[2])
    sr, sc, way = int(data[3]) - 1, int(data[4]) - 1, data[5]
    floor = data[6:]

    def fold(start, sign, size, i):
        x = (start + sign * i) % (2 * size - 2)
        return x if x < size else 2 * size - 2 - x

    visits = {}
    row, col = sr, sc
    for i in range(1, t + 1):
        row = fold(sr, 1 if way[0] == "S" else -1, r, i)
        col = fold(sc, 1 if way[1] == "E" else -1, c, i)
        visits[(row, col)] = visits.get((row, col), 0) + 1
    on = 0
    for a in range(r):
        for b in range(c):
            on += (int(floor[a][b]) + visits.get((a, b), 0)) % 2
    print(on, row + 1, col + 1)


main()
