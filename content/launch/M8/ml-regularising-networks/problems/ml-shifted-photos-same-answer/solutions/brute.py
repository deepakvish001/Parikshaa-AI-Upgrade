import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, height, width, pad, views, classes = (int(v) for v in data[at:at + 6])
        at += 6
        size = height * width
        photos = [[int(v) for v in data[at + i * size:at + (i + 1) * size]] for i in range(n)]
        at += n * size
        plans = [[int(v) for v in data[at + i * 3 * views:at + (i + 1) * 3 * views]] for i in range(n)]
        at += 3 * n * views
        weights = [[float(v) for v in data[at + k * size:at + (k + 1) * size]] for k in range(classes)]
        at += classes * size
        bias = [float(v) for v in data[at:at + classes]]
        at += classes
        for i in range(n):
            total = [0.0] * classes
            for a in range(views):
                top, left, flip = plans[i][3 * a:3 * a + 3]
                view = []
                for y in range(height):
                    cut = []
                    for x in range(width):
                        yy, xx = y + top - pad, x + left - pad
                        inside = 0 <= yy < height and 0 <= xx < width
                        cut.append(photos[i][yy * width + xx] if inside else 0)
                    view += cut[::-1] if flip else cut
                print(" ".join(map(str, view)))
                scores = [sum(w * v for w, v in zip(weights[k], view)) + bias[k] for k in range(classes)]
                for k in range(classes):
                    under = 0.0
                    for other in scores:
                        gap = other - scores[k]
                        under += math.exp(gap) if gap < 700 else float("inf")
                    total[k] += 1 / under
            print(" ".join("%.8f" % (v / views) for v in total))


main()
