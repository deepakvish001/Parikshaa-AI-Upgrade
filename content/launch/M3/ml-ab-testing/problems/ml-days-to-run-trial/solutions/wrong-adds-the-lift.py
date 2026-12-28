import sys
import math
from statistics import NormalDist

import numpy as np


def trial_days(p, lift, w, alpha, power, visitors):
    q = min(0.999, max(0.0001, p + lift))
    m = (1 - w) * p + w * q
    a = math.sqrt(m * (1 - m) * (1 / (1 - w) + 1 / w))
    b = math.sqrt(p * (1 - p) / (1 - w) + q * (1 - q) / w)
    bell = NormalDist()
    root = (bell.inv_cdf(1 - alpha / 2) * a + bell.inv_cdf(power) * b) / abs(q - p)
    total = root * root
    old = math.ceil((1 - w) * total)
    new = math.ceil(w * total)
    return old, new, -(-(old + new) // visitors)


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        v = row.split()
        print(*trial_days(*[float(x) for x in v[:5]], int(v[5])))


main()
