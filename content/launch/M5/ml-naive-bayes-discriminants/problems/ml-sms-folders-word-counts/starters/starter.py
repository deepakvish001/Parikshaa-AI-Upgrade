import sys
import re
import numpy as np


def sort_texts(texts, labels, K, alpha, new):
    return [0] * len(new), [0.0] * len(new), [0] * len(new)


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(lines[0])):
        n, K, m, alpha = lines[at].split()
        n, K, m, alpha = int(n), int(K), int(m), float(alpha)
        at += 1
        pairs = [row.split(" ", 1) for row in lines[at:at + n]]
        at += n
        new = lines[at:at + m]
        at += m
        labels = np.array([int(p[0]) for p in pairs], dtype=np.int64)
        pick, score, skipped = sort_texts([p[1] for p in pairs], labels, K, alpha, new)
        for c, s, k in zip(pick, score, skipped):
            out.append("%d %.8f %d" % (c, s, k))
    print("\n".join(out))


main()
