import sys
import numpy as np


def many_tries(p_count, q_count, m):
    p, q = p_count / p_count.sum(), q_count / q_count.sum()
    R, s = p.copy(), 1.0
    for _ in range(m):
        R = np.maximum(R - s * q, 0.0)
        s = R.sum()
        if s <= 0:
            break
    kept = p - R
    first = np.minimum(p, q)
    hit = min(1.0, first.sum())
    b, left = np.zeros(len(p)), 1.0
    for _ in range(m):
        b += left * first
        left *= 1 - hit
        if left == 0:
            break
    b += left * p
    return kept.sum(), kept, 0.5 * np.abs(b - p).sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, m = int(data[at]), int(data[at + 1])
        at += 2
        p_count = np.array(data[at:at + V], dtype=np.int64)
        q_count = np.array(data[at + V:at + 2 * V], dtype=np.int64)
        at += 2 * V
        chance, kept, wrong = many_tries(p_count, q_count, m)
        print("%.7f %.7f" % (chance, wrong))
        print(" ".join("%.7f" % x for x in kept))


main()
