import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, K, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = [float(v) for v in data[at:at + n]]
        at += n
        w = [float(v) for v in data[at:at + K]]
        at += K
        row = []
        for i in range(n):
            total, where = 0.0, i
            for weight in reversed(w):
                if where < 0:
                    break
                total += weight * x[where]
                where -= d
            row.append("%.6f" % total)
        print(" ".join(row))


main()
