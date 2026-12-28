import sys
from itertools import combinations


def gap(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2


def pick_paints(pixels, k):
    colours = sorted(set(pixels))
    if len(colours) <= k:
        return (colours * k)[:len(colours)] + [colours[0]] * (k - len(colours))
    best = None
    for start in combinations(colours, k):
        paints = list(start)
        while True:
            groups = [[] for _ in range(k)]
            for p in pixels:
                groups[min(range(k), key=lambda j: gap(p, paints[j]))].append(p)
            new = [tuple(sum(p[a] for p in g) / len(g) for a in range(3)) if g else paints[j] for j, g in enumerate(groups)]
            if new == paints:
                break
            paints = new
        error = sum(min(gap(p, c) for c in paints) for p in pixels)
        if best is None or error < best[0]:
            best = (error, paints)
    return best[1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        h, w, k = data[at:at + 3]
        at += 3
        pixels = [tuple(data[at + 3 * i:at + 3 * i + 3]) for i in range(h * w)]
        at += 3 * h * w
        for c in pick_paints(pixels, k):
            print("%.4f %.4f %.4f" % tuple(c))


main()
