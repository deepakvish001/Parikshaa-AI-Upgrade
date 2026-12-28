import sys
import math


def fair_means(values, log_fair, log_borrowed):
    logs = [g - r for g, r in zip(log_fair, log_borrowed)]
    shares = []
    for mine in logs:
        if mine == -math.inf:
            shares.append(0.0)
            continue
        times = 0.0
        for other in logs:
            gap = other - mine
            times += math.exp(gap) if gap < 600 else 1e260
        shares.append(1 / times)
    means = [math.fsum(s * v for s, v in zip(shares, row)) for row in values]
    return means, 1 / math.fsum(s * s for s in shares)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(k + 2):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        means, games = fair_means(rows[2:], rows[0], rows[1])
        print(" ".join("%.9f" % x for x in [games] + means))


main()
