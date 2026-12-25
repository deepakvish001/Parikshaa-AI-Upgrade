import sys


MOD = 10**9 + 7


def sheet_total(points):
    # points is a list of (x, y, z). Return the sum of squared areas over pairs, modulo 10^9 + 7.
    xx = yy = zz = xy = xz = yz = 0
    for x, y, z in points:
        xx, yy, zz = xx + x * x, yy + y * y, zz + z * z
        xy, xz, yz = xy + x * y, xz + x * z, yz + y * z  # viz: cable
    total = xx * yy - xy * xy
    total += xx * zz - xz * xz
    total += yy * zz - yz * yz
    return total % MOD


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    points = [(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]) for i in range(data[0])]
    print(sheet_total(points))


main()
