import sys


def one(K, R, c, p, width, height, near):
    x, y, z, w = p
    if w == 0:
        d, limit = [x, y, z], 0.0
    else:
        d, limit = [x / w - c[0], y / w - c[1], z / w - c[2]], near
    X, Y, Z = [r[0] * d[0] + r[1] * d[1] + r[2] * d[2] for r in R]
    if Z <= limit:
        return 0, 0.0, 0.0
    a, b = X / Z, Y / Z
    u = K[0][0] * a + K[0][1] * b + K[0][2]
    v = K[1][1] * b + K[1][2]
    if u < 0 or v < 0 or u >= width or v >= height:
        return 1, u, v
    return 2, u, v


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, width, height, near = int(data[at]), data[at + 1], data[at + 2], data[at + 3]
        at += 4
        K = [data[at + 3 * i:at + 3 * i + 3] for i in range(3)]
        R = [data[at + 9 + 3 * i:at + 12 + 3 * i] for i in range(3)]
        c = data[at + 18:at + 21]
        at += 21
        for _ in range(n):
            print("%d %.6f %.6f" % one(K, R, c, data[at:at + 4], width, height, near))
            at += 4


main()
