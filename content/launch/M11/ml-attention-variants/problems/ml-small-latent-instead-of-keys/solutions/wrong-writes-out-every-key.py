import sys
import numpy as np


def latent_answers(C, WK, WV, H, Q, seen):
    r = C.shape[1]
    d, e = WK.shape[1] // H, WV.shape[1] // H
    up_k = WK.reshape(r, H, d)
    keys = C @ WK
    keys = keys.reshape(len(C), H, d)
    up_v = WV.reshape(r, H, e)
    out = np.empty((len(Q), H * e))
    for j in range(len(Q)):
        short = np.einsum("hd,rhd->hr", Q[j].reshape(H, d), up_k) / np.sqrt(d)
        rows = C[:seen[j]]
        score = short @ rows.T
        score -= score.max(axis=1, keepdims=True)
        weight = np.exp(score)
        weight /= weight.sum(axis=1, keepdims=True)
        out[j] = np.einsum("hr,rhe->he", weight @ rows, up_v).ravel()
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, r, H, d, e, m = (int(x) for x in data[at:at + 6])
        at += 6
        C, WK, WV, Q = table(n, r), table(r, H * d), table(r, H * e), table(m, H * d)
        seen = np.array(data[at:at + m], dtype=np.int64)
        at += m
        out = latent_answers(C, WK, WV, H, Q, seen)
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
