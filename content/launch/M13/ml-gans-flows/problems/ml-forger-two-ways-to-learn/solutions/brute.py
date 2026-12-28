import sys
import math


def belief(s):
    if s >= 0:
        return 1.0 / (1.0 + math.exp(-s))
    e = math.exp(s)
    return e / (1.0 + e)


def minus_log_belief(s):
    if s >= 0:
        return math.log1p(math.exp(-s))
    return -s + math.log1p(math.exp(s))


def forger_losses(real, fake):
    m = len(fake)
    inspector = 0.0
    for r in real:
        inspector += minus_log_belief(r) / len(real)
    first = second = 0.0
    slope_a, slope_b = [], []
    for f in fake:
        first -= minus_log_belief(-f) / m
        second += minus_log_belief(f) / m
        slope_a.append(-belief(f) / m)
        slope_b.append(-belief(-f) / m)
    return inspector - first, first, second, slope_a, slope_b


def show(values):
    return " ".join("%.6f" % (round(v, 6) + 0.0) for v in values)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        real = [float(x) for x in data[at:at + n]]
        at += n
        fake = [float(x) for x in data[at:at + m]]
        at += m
        d, a, b, slope_a, slope_b = forger_losses(real, fake)
        print(show([d, a, b]))
        print(show(slope_a))
        print(show(slope_b))


main()
