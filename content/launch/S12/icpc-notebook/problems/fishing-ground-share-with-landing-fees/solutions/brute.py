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
        cuts = {0.0, float(W)}
        for a, b, c in lines:
            for d, e, k in lines:
                det = a * e - d * b
                if det:
                    at = (c * e - k * b) / det
                    if 0 < at < W:
                        cuts.add(at)
        cuts = sorted(cuts)
        for left, right in zip(cuts, cuts[1:]):
            mid = (left + right) / 2
            low, high = 0.0, float(H)
            for a, b, c in lines:
                if b > 0:
                    high = min(high, (c - a * mid) / b)
                elif b < 0:
                    low = max(low, (c - a * mid) / b)
                elif a * mid > c:
                    high = -1.0
            if high > low:
                total += (high - low) * (right - left)
    print("%.9f" % total)


main()
