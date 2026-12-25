import sys


def coop_area(W, H, harbours):
    # harbours holds (x, y, f, own). Return the area that goes to our harbours.
    total = 0.0
    for i, (x, y, f, own) in enumerate(harbours):
        if not own:
            continue
        shape = [(0.0, 0.0), (W, 0.0), (W, H), (0.0, H)]
        for j, (u, v, g, _) in enumerate(harbours):
            if j == i or not shape or harbours[j][3]:
                continue
            a = 2 * (u - x)
            b = 2 * (v - y)
            c = u * u + v * v + g - x * x - y * y - f
            side = [a * p + b * q - c for p, q in shape]
            if max(side) > 0:
                kept = []
                for k, (p, q) in enumerate(shape):
                    s = side[k]
                    t = side[(k + 1) % len(shape)]
                    r, z = shape[(k + 1) % len(shape)]
                    if s <= 0:
                        kept.append((p, q))
                    if s * t < 0:
                        m = s / (s - t)
                        kept.append((p + (r - p) * m, q + (z - q) * m))
                shape = kept
            corners = len(shape)  # viz: cut
        area = 0.0
        for k in range(len(shape)):
            p, q = shape[k - 1]
            r, z = shape[k]
            area += p * z - r * q
        total += abs(area) / 2
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    W, H, n = data[:3]
    harbours = [tuple(data[3 + 4 * i : 7 + 4 * i]) for i in range(n)]
    print("%.9f" % coop_area(W, H, harbours))


main()
