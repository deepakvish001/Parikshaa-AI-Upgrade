import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    pts = [data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]
    total = 0
    for i in range(len(pts)):
        ax, ay, az = pts[i]
        for j in range(i + 1, len(pts)):
            bx, by, bz = pts[j]
            cx, cy, cz = ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx
            total += cx * cx + cy * cy + cz * cz
    print(total % (10**9 + 7))


main()
