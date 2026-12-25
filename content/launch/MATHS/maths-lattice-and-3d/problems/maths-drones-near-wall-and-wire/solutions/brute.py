import sys


def main():
    data = iter(sys.stdin.read().split())
    num = lambda: int(next(data))
    n, q = num(), num()
    a, b, c = num(), num(), num()
    px, py, pz, ux, uy, uz = [num() for _ in range(6)]
    drones = [(num(), num(), num()) for _ in range(n)]
    for _ in range(q):
        kind = num()
        d = num() if kind == 1 else 0
        r = num()
        found = 0
        for x, y, z in drones:
            if kind == 1:
                h = a * x + b * y + c * z - d
                found += h * h <= r * r * (a * a + b * b + c * c)
            else:
                i, j, k = x - px, y - py, z - pz
                s = (j * uz - k * uy) ** 2 + (k * ux - i * uz) ** 2 + (i * uy - j * ux) ** 2
                found += s <= r * r * (ux * ux + uy * uy + uz * uz)
        print(found)


main()
