import sys
import numpy as np


def bowler_forecast(a, b, wickets, balls, m, k):
    A = a + wickets
    B = b + balls - wickets
    mean = A / (A + B)
    peak = (A - 1) / (A + B - 2) if A + B != 2 else mean
    if k > m:
        return mean, peak, 0.0, 0.0
    j = np.arange(m)
    steps = np.log((m - j) / (j + 1.0)) + np.log((A + j) / (B + (m - j - 1)))
    logs = np.concatenate(([0.0], np.cumsum(steps)))
    chance = np.exp(logs - logs.max())
    chance /= chance.sum()
    return mean, peak, float(chance[k]), float(chance[k:].sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b = float(data[at]), float(data[at + 1])
        wickets, balls, m, k = (int(x) for x in data[at + 2:at + 6])
        at += 6
        print("%.8f %.8f %.8f %.8f" % bowler_forecast(a, b, wickets, balls, m, k))


main()
