import sys
import numpy as np


def send_visitors(scores, tau, draws):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, tau = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        scores = np.array(data[at:at + k], dtype=np.float64)
        at += k
        draws = np.array(data[at:at + m], dtype=np.float64)
        at += m
        shares, picks = send_visitors(scores, tau, draws)
        print(" ".join("%.6f" % x for x in shares))
        print(" ".join(str(int(x)) for x in picks))


main()
