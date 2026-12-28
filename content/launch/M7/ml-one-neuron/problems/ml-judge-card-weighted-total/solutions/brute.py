import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        w = [float(v) for v in data[at:at + d]]
        at += d
        out = []
        for _ in range(n):
            total = b
            for j in range(d):
                total += int(data[at + j]) * w[j]
            at += d
            out.append("%.6f" % total)
        print(" ".join(out))


main()
