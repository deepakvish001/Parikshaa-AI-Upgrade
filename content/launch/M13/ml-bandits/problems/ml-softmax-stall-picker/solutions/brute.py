import sys
import math


def send_visitors(scores, tau, draws):
    shares = []
    for mine in scores:
        below = 0.0
        for other in scores:
            power = (other - mine) / tau
            if power > 600:
                below = None
                break
            below += math.exp(power)
        shares.append(0.0 if below is None else 1.0 / below)
    picks = []
    for u in draws:
        total = 0.0
        stall = len(scores) - 1
        for i, p in enumerate(shares):
            total += p
            if total > u:
                stall = i
                break
        picks.append(stall)
    return shares, picks


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, tau = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        scores = [float(x) for x in data[at:at + k]]
        at += k
        draws = [float(x) for x in data[at:at + m]]
        at += m
        shares, picks = send_visitors(scores, tau, draws)
        print(" ".join("%.6f" % x for x in shares))
        print(" ".join(str(x) for x in picks))


main()
