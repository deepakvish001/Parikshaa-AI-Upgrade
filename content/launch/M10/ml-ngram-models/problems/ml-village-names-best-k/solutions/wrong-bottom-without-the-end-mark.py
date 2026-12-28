import sys
import numpy as np


def best_k(train, dev, ks):
    def table(names):
        text = "".join(name + "{" for name in names).encode()
        after = np.frombuffer(text, dtype=np.uint8).astype(np.int64) - 97
        before = np.concatenate(([26], after[:-1]))[:len(after)]
        return np.bincount(before * 27 + after, minlength=729).reshape(27, 27)

    seen, need = table(train), table(dev)
    total = seen.sum(axis=1)
    a, b = np.nonzero(need)
    times = need[a, b]
    scores = np.empty(len(ks))
    for i, k in enumerate(ks):
        top = seen[a, b] + k
        if (top == 0).any():
            scores[i] = np.inf
            continue
        logs = np.log(top / (total[a] + 26 * k))
        scores[i] = np.exp(-(times * logs).sum() / times.sum())
    low = scores.min()
    return ks[scores <= low * (1 + 1e-9)].min(), scores


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        train = data[at:at + m]
        at += m
        dev = data[at:at + d]
        at += d
        ks = np.array(data[at:at + q], dtype=np.float64)
        at += q
        k, scores = best_k(train, dev, ks)
        print("%.6f" % k)
        print(" ".join("%.6f" % s for s in scores))


main()
