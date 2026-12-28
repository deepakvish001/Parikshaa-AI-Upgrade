import sys


def one_knob(column, w, lr, eps):
    rate = 0.0
    for t in range(len(column)):
        total = 0.0
        for g in column[:t + 1]:
            total += g * g
        rate = lr / (total ** 0.5 + eps)
        w -= rate * column[t]
    return w, rate


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d, lr, eps = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        start = [float(x) for x in data[at:at + d]]
        at += d
        rows = [[float(x) for x in data[at + i * d:at + (i + 1) * d]] for i in range(T)]
        at += T * d
        done = [one_knob([row[i] for row in rows], start[i], lr, eps) for i in range(d)]
        print(" ".join("%.6f" % a for a, b in done))
        print(" ".join("%.6f" % b for a, b in done))


main()
