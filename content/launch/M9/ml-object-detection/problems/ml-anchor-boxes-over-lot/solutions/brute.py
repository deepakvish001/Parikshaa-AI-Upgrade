import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rows, cols, stride, ns, nr = [int(x) for x in data[at:at + 5]]
        at += 5
        scales = [float(x) for x in data[at:at + ns]]
        at += ns
        ratios = [float(x) for x in data[at:at + nr]]
        at += nr
        wide, high = cols * stride, rows * stride
        for r in range(rows):
            for c in range(cols):
                mx, my = c * stride + stride / 2, r * stride + stride / 2
                for s in scales:
                    for q in ratios:
                        w = (s * s / q) ** 0.5
                        h = q * w
                        left, right = mx - w / 2, mx + w / 2
                        up, down = my - h / 2, my + h / 2
                        out = max(-left, -up, right - wide, down - high)
                        print("%.6f %.6f %.6f %.6f %d" % (left, up, right, down, 1 if out <= 1e-6 else 0))


main()
