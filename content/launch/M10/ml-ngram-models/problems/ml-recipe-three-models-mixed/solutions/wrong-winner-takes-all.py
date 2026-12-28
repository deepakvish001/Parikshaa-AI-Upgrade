import sys
import numpy as np


def mix_weights(P, times, start, rounds):
    keep = P.max(axis=1) > 0
    w = start.astype(np.float64)
    scores = np.full(rounds + 1, np.inf)
    if not keep.any():
        return w, scores
    Q = P[keep]
    share = times[keep] / times[keep].sum()
    for r in range(rounds + 1):
        parts = Q * w
        mix = parts.sum(axis=1)
        scores[r] = np.exp(-(share @ np.log(mix)))
        if r < rounds:
            w = share @ (parts == parts.max(axis=1, keepdims=True)).astype(float)
            w = w / w.sum()
            w = np.maximum(w, 1e-12)
    return w, scores


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, rounds = int(data[at]), int(data[at + 1])
        start = np.array(data[at + 2:at + 5], dtype=np.float64)
        at += 5
        table = np.array(data[at:at + 4 * M], dtype=np.float64).reshape(M, 4)
        at += 4 * M
        w, scores = mix_weights(table[:, 1:].copy(), table[:, 0].astype(np.int64), start, rounds)
        print(" ".join("%.6f" % x for x in w))
        print(" ".join("%.6f" % x for x in scores))


main()
