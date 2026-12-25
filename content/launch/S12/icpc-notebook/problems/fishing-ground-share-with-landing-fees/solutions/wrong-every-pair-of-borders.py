import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    W, H, n = data[:3]
    spots = [data[3 + 4 * i : 7 + 4 * i] for i in range(n)]
    total = 0.0
    for i, (x, y, f, own) in enumerate(spots):
        if not own:
            continue
        lines = [(-1, 0, 0), (1, 0, W), (0, -1, 0), (0, 1, H)]
        for j, (u, v, g, _) in enumerate(spots):
            if j != i:
                lines.append((2 * (u - x), 2 * (v - y), u * u + v * v + g - x * x - y * y - f))
        corners = []
        for k, (a, b, c) in enumerate(lines):
            for d, e, h in lines[:k]:
                det = a * e - d * b
                if not det:
                    continue
                p = (c * e - h * b) / det
                q = (a * h - d * c) / det
                for r, s, t in lines:
                    if r * p + s * q > t + 1e-7:
                        break
                else:
                    corners.append((p, q))
        if len(corners) < 3:
            continue
        mx = sum(p for p, q in corners) / len(corners)
        my = sum(q for p, q in corners) / len(corners)
        corners.sort(key=lambda c: math.atan2(c[1] - my, c[0] - mx))
        area = 0.0
        for k in range(len(corners)):
            p, q = corners[k - 1]
            r, z = corners[k]
            area += p * z - r * q
        total += abs(area) / 2
    print("%.9f" % total)


import math

main()
