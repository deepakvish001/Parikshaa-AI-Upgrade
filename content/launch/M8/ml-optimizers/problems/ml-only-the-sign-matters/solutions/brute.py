import sys


def one_weight(column, w, lr, mix, hold, decay):
    m = 0.0
    for g in column:
        c = mix * m + (1 - mix) * g
        turn = 0
        if c > 0:
            turn = 1
        elif c < 0:
            turn = -1
        w = w - lr * (turn + decay * w)
        m = hold * m + (1 - hold) * g
    return w, m


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d = int(data[at]), int(data[at + 1])
        lr, mix, hold, decay = [float(x) for x in data[at + 2:at + 6]]
        at += 6
        start = [float(x) for x in data[at:at + d]]
        at += d
        done = []
        for i in range(d):
            column = [float(data[at + row * d + i]) for row in range(T)]
            done.append(one_weight(column, start[i], lr, mix, hold, decay))
        at += T * d
        print(" ".join("%.6f" % a for a, b in done))
        print(" ".join("%.6f" % b for a, b in done))


main()
