import sys
import numpy as np


def unknown_scores(train, test, W, cuts):
    count = np.bincount(train, minlength=W)
    seen = count[test]
    N = len(train)
    plain = np.empty(len(cuts))
    fair = np.empty(len(cuts))
    for i, cut in enumerate(cuts):
        cut = cut + 1
        keep = count >= cut
        K = int(keep.sum())
        unk = N - int(count[keep].sum())
        out = seen < cut
        bottom = N + K + 1
        surprise = -np.log(np.where(out, unk + 1, seen + 1) / bottom)
        plain[i] = np.exp(surprise.mean())
        share = out.mean() * np.log(max(W - K, 1))
        fair[i] = np.exp(surprise.mean() + share)
    return plain, fair


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        W, N, M, q = (int(x) for x in data[at:at + 4])
        at += 4
        train = data[at:at + N]
        at += N
        test = data[at:at + M]
        at += M
        cuts = data[at:at + q]
        at += q
        plain, fair = unknown_scores(train, test, W, cuts)
        print(" ".join("%.6f" % x for x in plain))
        print(" ".join("%.6f" % x for x in fair))


main()
