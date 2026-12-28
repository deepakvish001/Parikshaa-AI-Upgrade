import sys
import math
from statistics import NormalDist

import numpy as np


def trial_days(p, lift, w, alpha, power, visitors):
    return 0, 0, 0


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        v = row.split()
        print(*trial_days(*[float(x) for x in v[:5]], int(v[5])))


main()
