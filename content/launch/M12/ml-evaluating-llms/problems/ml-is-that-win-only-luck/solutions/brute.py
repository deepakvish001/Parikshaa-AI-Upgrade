import sys


def fits(q, p, n, z):
    return n * (p - q) ** 2 <= z * z * q * (1 - q)


def edge(outside, inside, p, n, z):
    if fits(outside, p, n, z):
        return outside
    for _ in range(70):
        middle = (outside + inside) / 2
        if fits(middle, p, n, z):
            inside = middle
        else:
            outside = middle
    return inside


def spread(p, n, z):
    if n == 0:
        return 1.0
    return 2 * z / (1 + z * z / n) * (p * (1 - p) / n + z * z / (4 * n * n)) ** 0.5


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, z, width = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        rows = [[int(x) for x in data[at + r * k:at + r * k + k]] for r in range(3)]
        at += 3 * k
        for w, d, l in zip(*rows):
            n = w + d + l
            if n == 0:
                p, low, high = 0.5, 0.0, 1.0
            else:
                p = (w + d / 2) / n
                low, high = edge(0.0, p, p, n, z), edge(1.0, p, p, n, z)
            verdict = 1 if low > 0.5 else -1 if high < 0.5 else 0
            more = 0
            while spread(p, n + more, z) > width:
                more += 1
            print("%.6f %.6f %d %d" % (low, high, verdict, more))


main()
