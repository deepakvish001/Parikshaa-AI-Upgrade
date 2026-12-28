import sys
import numpy as np


def draw_report(draws, n):
    T, m = draws.shape
    flat = (draws + np.arange(T)[:, None] * n).ravel()
    counts = np.bincount(flat, minlength=T * n).reshape(T, n)
    share = (counts > 0).sum(axis=1) / n
    missed = (counts == 0).sum(axis=0)
    chance = 1.0 - (1.0 - 1.0 / n) ** m
    return counts, share, missed, chance


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        T, m, n = (int(v) for v in data[at:at + 3])
        at += 3
        draws = data[at:at + T * m].reshape(T, m).copy()
        at += T * m
        counts, share, missed, chance = draw_report(draws, n)
        for k in range(T):
            out.append(" ".join(map(str, counts[k].tolist())) + " %.6f" % share[k])
        out.append(" ".join(map(str, missed.tolist())))
        out.append("%.6f" % chance)
    print("\n".join(out))


main()
