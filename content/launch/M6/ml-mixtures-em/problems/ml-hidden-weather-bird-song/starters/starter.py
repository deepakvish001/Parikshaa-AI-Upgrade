import sys
import numpy as np


def night_scores(starts, trans, emits, sounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, S, M, n = [int(x) for x in data[at:at + 4]]
        at += 4
        size = S * (1 + S + M)
        v = np.array(data[at:at + K * size], dtype=np.float64).reshape(K, size)
        at += K * size
        starts = v[:, :S].copy()
        trans = v[:, S:S + S * S].reshape(K, S, S).copy()
        emits = v[:, S + S * S:].reshape(K, S, M).copy()
        sounds = np.array(data[at:at + n], dtype=np.int64)
        at += n
        logs, best = night_scores(starts, trans, emits, sounds)
        print(" ".join("impossible" if v == -np.inf else "%.6f" % v for v in logs), best)


main()
