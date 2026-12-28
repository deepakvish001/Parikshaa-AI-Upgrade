import sys
from math import exp

import numpy as np


def old_days_mix(notes, sales, prices):
    notes, sales = notes.tolist(), sales.tolist()
    n, d, c = len(notes), len(notes[0]), len(sales[0])
    answer = []
    for price in prices.tolist():
        days = [[0.0] * c]
        for i in range(1, n):
            points = []
            for j in range(i):
                like = 0.0
                for k in range(d):
                    like += notes[i][k] * notes[j][k]
                points.append(like - price * (i - j))
            top = max(points)
            whole = 0.0
            mix = [0.0] * c
            for j in range(i):
                weight = exp(points[j] - top)
                whole += weight
                for k in range(c):
                    mix[k] += weight * sales[j][k]
            days.append([m / whole for m in mix])
        answer.append(days)
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, c, h = (int(v) for v in data[at:at + 4])
        at += 4
        rest = np.array(data[at:at + h + n * d + n * c], dtype=np.float64)
        at += len(rest)
        prices = rest[:h]
        notes = rest[h:h + n * d].reshape(n, d)
        sales = rest[h + n * d:].reshape(n, c)
        for days in old_days_mix(notes, sales, prices):
            for mix in days:
                print(" ".join("%.6f" % v for v in mix))


main()
