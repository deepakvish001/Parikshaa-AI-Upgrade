import sys


def field_slopes(H, dx, dy):
    r, c = len(H), len(H[0])
    gx = [[0.0] * c for _ in range(r)]
    gy = [[0.0] * c for _ in range(r)]
    for i in range(r):
        for j in range(c):
            west, east = max(j - 1, 0), min(j + 1, c - 1)
            south, north = max(i - 1, 0), min(i + 1, r - 1)
            if east > west:
                gx[i][j] = (H[i][east] - H[i][west]) / ((east - west) * dx)
            if north > south:
                gy[i][j] = (H[north][j] - H[south][j]) / ((north - south) * dy)
    steep = [[(gx[i][j] ** 2 + gy[i][j] ** 2) ** 0.5 for j in range(c)] for i in range(r)]
    top = max(max(row) for row in steep)
    for i in range(r):
        for j in range(c):
            if top - steep[i][j] < 1e-9:
                return gx, gy, i, j


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, dx, dy = (int(v) for v in data[at:at + 4])
        at += 4
        H = [[float(v) for v in data[at + i * c:at + i * c + c]] for i in range(r)]
        at += r * c
        gx, gy, row, col = field_slopes(H, dx, dy)
        for g in gx + gy:
            print(" ".join("%.6f" % v for v in g))
        print(row, col)


main()
