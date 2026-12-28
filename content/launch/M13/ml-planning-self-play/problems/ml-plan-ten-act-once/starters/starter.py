import sys
import numpy as np


def follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
    return np.zeros(len(track)), np.zeros(len(track))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, H, rounds, N, keep = [int(x) for x in data[at:at + 5]]
        grip, lam, sd0, p, v = [float(x) for x in data[at + 5:at + 10]]
        at += 10
        track = np.array(data[at:at + T], dtype=np.float64)
        gust = np.array(data[at + T:at + 2 * T], dtype=np.float64)
        at += 2 * T
        size = rounds * N * H
        draws = np.array(data[at:at + size], dtype=np.float64).reshape(rounds, N, H)
        at += size
        for row in follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
            print(" ".join("%.6f" % x for x in row))


main()
