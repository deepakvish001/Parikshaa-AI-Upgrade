import sys
import numpy as np


def learn_two_birds(longs, totals, a, b, q, rounds):
    longs = longs.astype(float)
    totals = totals.astype(float)
    short = totals - longs
    for _ in range(rounds):
        z = np.log(q / (1 - q)) + longs * np.log(a / b) + short * np.log((1 - a) / (1 - b))
        z = np.clip(z, -700, 700)
        r = 1 / (1 + np.exp(-z))
        r = np.round(r)
        rest = 1 - r
        if r @ totals >= 1e-9:
            a = (r @ longs) / (r @ totals)
        if rest @ totals >= 1e-9:
            b = (rest @ longs) / (rest @ totals)
        q = r.mean()
        a, b, q = np.clip([a, b, q], 0.001, 0.999)
    return a, b, q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds = int(data[at]), int(data[at + 1])
        a, b, q = [float(v) for v in data[at + 2:at + 5]]
        at += 5
        longs = np.array(data[at:at + n], dtype=np.int64)
        at += n
        totals = np.array(data[at:at + n], dtype=np.int64)
        at += n
        a, b, q = learn_two_birds(longs, totals, a, b, q, rounds)
        print("%.6f %.6f %.6f" % (a, b, q))


main()
