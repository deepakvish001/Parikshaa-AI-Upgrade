import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, size, epochs = map(int, data[at:at + 4])
        lr = float(data[at + 4])
        at += 5
        rows = []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d]] + [1.0])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        theta = [float(v) for v in data[at:at + d + 1]]
        at += d + 1
        for _ in range(epochs):
            start = 0
            while start < n:
                stop = min(n, start + size)
                errors = [sum(p * q for p, q in zip(rows[i], theta)) - y[i] for i in range(start, stop)]
                slope = [2 * sum(errors[i - start] * rows[i][j] for i in range(start, stop)) / (stop - start) for j in range(d + 1)]
                theta = [p - lr * g for p, g in zip(theta, slope)]
                start = stop
        print(" ".join("%.6f" % v for v in theta))


main()
