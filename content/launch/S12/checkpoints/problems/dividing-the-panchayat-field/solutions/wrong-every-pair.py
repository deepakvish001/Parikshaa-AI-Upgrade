import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    pts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    total = 0
    for i in range(n):
        ax, ay = pts[i]
        bx, by = pts[(i + 1) % n]
        total += (bx - pts[0][0]) * (ay - pts[0][1]) * -1 + (ax - pts[0][0]) * (by - pts[0][1])
    count = 0
    for i in range(n):
        ox, oy = pts[i]
        part = 0
        for step in range(2, n - 1):
            ux, uy = pts[(i + step - 1) % n]
            vx, vy = pts[(i + step) % n]
            part += (ux - ox) * (vy - oy) - (uy - oy) * (vx - ox)
            if abs(2 * part - total) <= 2 * d:
                count += 1
    print(count // 2)


main()
