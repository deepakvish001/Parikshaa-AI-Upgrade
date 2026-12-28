import sys


def area(b):
    return (b[2] - b[0]) * (b[3] - b[1])


def share(a, b):
    apart = a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1]
    if apart:
        return 0.0
    both = area((max(a[0], b[0]), max(a[1], b[1]), min(a[2], b[2]), min(a[3], b[3])))
    total = area(a) + area(b) - both
    return both / total if total else 0.0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, n = data[at], data[at + 1]
        at += 2
        boxes = [data[at + 4 * i:at + 4 * i + 4] for i in range(m + n)]
        at += 4 * (m + n)
        for a in boxes[:m]:
            print(" ".join("%.6f" % share(a, b) for b in boxes[m:]))


main()
