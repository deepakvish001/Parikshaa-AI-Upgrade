import sys
import numpy as np


def bowler_forecast(a, b, wickets, balls, m, k):
    A = a + wickets
    B = b + balls - wickets
    mean = A / (A + B)
    if A <= 1 and B <= 1:
        peak = mean
    elif A <= 1:
        peak = 0.0
    elif B <= 1:
        peak = 1.0
    else:
        peak = (A - 1) / (A + B - 2)
    if k > m:
        return mean, peak, 0.0, 0.0
    j = np.arange(m)
    steps = np.log((m - j) / (j + 1.0)) + np.log((A + j) / (B + (m - j - 1)))
    chance = [float(np.prod((B + j) / (A + B + j)))]
    for step in steps:
        chance.append(chance[-1] * float(np.exp(step)))
    chance = np.array(chance)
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
