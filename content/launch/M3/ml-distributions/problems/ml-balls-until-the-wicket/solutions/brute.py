import sys


def wicket_waits(p, k, q):
    on, after = [], []
    for ball in k:
        none_yet = 1.0
        for _ in range(ball - 1):
            none_yet *= 1 - p
        on.append(none_yet * p)
        after.append(none_yet * (1 - p))
    fewest = []
    for want in q:
        n, none_yet = 1, 1 - p
        while 1 - none_yet < want - 1e-12:
            n += 1
            none_yet *= 1 - p
        fewest.append(n)
    return on, after, 1 / p, fewest


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, r = float(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        k = [int(v) for v in data[at:at + m]]
        at += m
        q = [float(v) for v in data[at:at + r]]
        at += r
        on, after, mean, fewest = wicket_waits(p, k, q)
        print("%.6f" % mean)
        for a, b in zip(on, after):
            print("%.6f %.6f" % (a, b))
        print(" ".join("%d" % n for n in fewest))


main()
