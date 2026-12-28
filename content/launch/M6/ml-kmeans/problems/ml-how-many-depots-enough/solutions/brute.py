import sys


def pick_depots(ks, bills):
    m = len(ks)
    for i in range(1, m):
        if bills[i] > bills[i - 1]:
            return 0, 0.0, ks[i]
    wide, tall = ks[-1] - ks[0], bills[0] - bills[-1]
    if wide == 0 or tall == 0:
        return ks[0], 0.0, 0
    below = [wide * tall - (ks[i] - ks[0]) * tall - (bills[i] - bills[-1]) * wide for i in range(m)]
    for i in range(m):
        if all(below[i] >= below[j] for j in range(m)):
            return ks[i], below[i] / (wide * tall) / 2 ** 0.5, 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        m = data[at]
        ks = data[at + 1:at + 1 + m]
        bills = data[at + 1 + m:at + 1 + 2 * m]
        at += 1 + 2 * m
        print("%d %.6f %d" % pick_depots(ks, bills))


main()
