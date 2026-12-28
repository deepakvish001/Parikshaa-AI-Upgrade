import sys
import numpy as np


def keep_middle(trusted, pages, V, alpha, low, high):
    words = np.concatenate(trusted)
    first = (np.bincount(words, minlength=V) + 1) / (len(words) + V)
    before = np.concatenate([p[:-1] for p in trusted])
    after = np.concatenate([p[1:] for p in trusted])
    pair = np.bincount(before * V + after, minlength=V * V).reshape(V, V)
    follow = np.bincount(words, minlength=V)
    ppl = np.empty(len(pages))
    for i, page in enumerate(pages):
        a, b = page[:-1], page[1:]
        chance = first[page]
        chance[1:] = (pair[a, b] + alpha * first[b]) / (follow[a] + alpha)
        ppl[i] = np.exp(-np.log(chance).mean())
    order = np.sort(ppl)
    last = len(pages) - 1
    down = order[low * last // 100]
    up = order[-(-high * last // 100)]
    kept = np.flatnonzero((ppl >= down * (1 - 1e-9)) & (ppl <= up * (1 + 1e-9)))
    return ppl, kept


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, alpha, low, high = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        K, M = int(data[at + 4]), int(data[at + 5])
        at += 6
        rows = []
        for _ in range(K + M):
            size = int(data[at])
            rows.append(np.array(data[at + 1:at + 1 + size], dtype=np.int64))
            at += 1 + size
        ppl, kept = keep_middle(rows[:K], rows[K:], V, alpha, low, high)
        print(" ".join("%.6f" % x for x in ppl))
        print(" ".join(map(str, [len(kept)] + [int(x) for x in kept])))


main()
