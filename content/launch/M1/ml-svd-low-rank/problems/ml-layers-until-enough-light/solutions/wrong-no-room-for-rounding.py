import sys
import numpy as np


def layers_needed(A, wishes):
    light = np.linalg.svd(A, compute_uv=False) ** 2
    total = light.sum()
    if total == 0:
        return np.zeros(len(wishes), dtype=np.int64), np.ones(len(wishes))
    share = np.concatenate(([0.0], np.cumsum(light) / total))
    k = np.minimum(np.searchsorted(share, wishes, side="left"), len(light))
    return k, share[k]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, q = [int(x) for x in data[at:at + 3]]
        at += 3
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        wishes = np.array(data[at:at + q], dtype=np.float64)
        at += q
        ks, shares = layers_needed(A, wishes)
        for k, s in zip(ks, shares):
            out.append("%d %.6f" % (k, s))
    print("\n".join(out))


main()
