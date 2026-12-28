import sys


def lens_at(x, y, k1, k2, p1, p2, k3):
    s = x * x + y * y
    return 1 + s * (k1 + s * (k2 + s * k3)), 2 * p1 * x * y + p2 * (s + 2 * x * x), p1 * (s + 2 * y * y) + 2 * p2 * x * y


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, most, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        fx, fy, cx, cy = [float(a) for a in data[at + 3:at + 7]]
        lens = [float(a) for a in data[at + 7:at + 12]]
        at += 12
        for _ in range(n):
            u, v = float(data[at]), float(data[at + 1])
            at += 2
            bx, by = (u - cx) / fx, (v - cy) / fy
            x, y, steps = bx, by, 0
            while steps < most:
                g, dx, dy = lens_at(x, y, *lens)
                nx, ny = (bx - dx) / g, (by - dy) / g
                steps += 1
                still = abs(nx - x) < tol and abs(ny - y) < tol
                x, y = nx, ny
                if still:
                    break
            g, dx, dy = lens_at(x, y, *lens)
            gap = ((fx * (g * x + dx - bx)) ** 2 + (fy * (g * y + dy - by)) ** 2) ** 0.5
            print("%.6f %.6f %d %.6f" % (fx * x + cx, fy * y + cy, steps, gap))


main()
