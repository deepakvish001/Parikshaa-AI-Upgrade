import sys


def one_route(y, m, al, be, ga, steps):
    n = len(y)
    first = sum(y[:m]) / m
    second = sum(y[m:2 * m]) / m
    level = {m - 1: first}
    trend = {m - 1: (second - first) / m}
    factor = {i: y[i] / first for i in range(m)}
    gaps = []
    for t in range(m, n):
        hope = level[t - 1] + trend[t - 1]
        gaps.append(abs(y[t] - hope * factor[t - m]))
        level[t] = al * y[t] / factor[t - m] + (1 - al) * hope
        trend[t] = be * (level[t] - level[t - 1]) + (1 - be) * trend[t - 1]
        factor[t] = ga * y[t] / level[t] + (1 - ga) * factor[t - m]
    ahead = []
    for h in range(1, steps + 1):
        month = n - 1 + h
        while month > n - 1:
            month -= m
        ahead.append((level[n - 1] + h * trend[n - 1]) * factor[month])
    return ahead, sum(gaps) / len(gaps)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        routes, n, m, steps = [int(v) for v in data[at:at + 4]]
        al, be, ga = [float(v) for v in data[at + 4:at + 7]]
        at += 7
        for _ in range(routes):
            y = [float(v) for v in data[at:at + n]]
            at += n
            ahead, miss = one_route(y, m, al, be, ga, steps)
            print(" ".join("%.7f" % v for v in ahead + [miss]))


main()
