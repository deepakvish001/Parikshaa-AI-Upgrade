import sys


def one_weight(column, w, lr, keep, eps, calm, share):
    rates = []
    s = 0.0
    for g in column:
        s = keep * s + (1 - keep) * g * g
        rates.append(lr / (s ** 0.5 + eps))
        w -= rates[-1] * g
    goal = share * rates[calm - 1]
    for step in range(calm + 1, len(column) + 1):
        if all(r >= goal for r in rates[step - 1:]):
            return w, step
    return w, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d = int(data[at]), int(data[at + 1])
        lr, keep, eps = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        calm, share = int(data[at + 5]), float(data[at + 6])
        at += 7
        start = [float(x) for x in data[at:at + d]]
        at += d
        done = []
        for i in range(d):
            column = [float(data[at + row * d + i]) for row in range(T)]
            done.append(one_weight(column, start[i], lr, keep, eps, calm, share))
        at += T * d
        print(" ".join("%.6f" % a for a, b in done))
        print(" ".join("%d" % b for a, b in done))


main()
