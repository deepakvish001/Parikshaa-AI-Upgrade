import sys
import numpy as np


def judge_by_others(mess, rice, fallback):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, fallback = int(data[at]), int(data[at + 1])
        at += 2
        mess = data[at:at + n].copy()
        rice = data[at + n:at + 2 * n].copy()
        at += 2 * n
        guess, honest, kind = judge_by_others(mess, rice, fallback)
        print(" ".join("%.6f" % x for x in guess))
        print("%.6f %.6f" % (honest, kind))


main()
