import sys
import math


def read_roll(chance, weight, m, r):
    found = []

    def build(i, digits, total, log):
        if i == len(chance):
            if total % m == r:
                found.append((digits, log))
            return
        for d in range(10):
            if chance[i][d] > 0:
                build(i + 1, digits + str(d), total + weight[i] * d, log + math.log(chance[i][d]))

    build(0, "", 0, 0.0)
    if not found:
        return None
    top = max(log for _, log in found)
    digits, log = min(p for p in found if p[1] > top - 1e-9)
    return digits, log, 1 / math.fsum(math.exp(x - log) for _, x in found)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, r = [int(x) for x in data[at:at + 3]]
        at += 3
        weight = [int(x) for x in data[at:at + n]]
        at += n
        chance = []
        for _ in range(n):
            chance.append([float(x) for x in data[at:at + 10]])
            at += 10
        got = read_roll(chance, weight, m, r)
        print("none" if got is None else "%s %.6f %.6f" % got)


main()
