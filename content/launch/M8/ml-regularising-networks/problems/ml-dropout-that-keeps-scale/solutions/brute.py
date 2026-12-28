import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, rate = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        cells = [float(v) for v in data[at:at + 2 * n * d]]
        at += 2 * n * d
        for i in range(n):
            row = []
            for j in range(d):
                off = cells[n * d + i * d + j] < rate
                row.append("%.8f" % (0.0 if off else cells[i * d + j] / (1.0 - rate)))
            print(" ".join(row))
        for i in range(n):
            print(" ".join("%.8f" % v for v in cells[i * d:i * d + d]))


main()
