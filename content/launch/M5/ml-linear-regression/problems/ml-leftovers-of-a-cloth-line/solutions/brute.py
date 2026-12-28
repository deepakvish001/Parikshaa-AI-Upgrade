import sys


def leftovers(x, y, slope, intercept):
    total = 0.0
    row, far = 0, 0.0
    for i in range(len(x)):
        r = y[i] - (slope * x[i] + intercept)
        total += r * r
        if i == 0 or (r if r >= 0 else -r) > (far if far >= 0 else -far):
            row, far = i, r
    return total, row, far


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, slope, intercept = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        x = [int(v) for v in data[at:at + n]]
        y = [int(v) for v in data[at + n:at + 2 * n]]
        at += 2 * n
        total, row, far = leftovers(x, y, slope, intercept)
        print("%.6f %d %.6f" % (total, row, far))


main()
