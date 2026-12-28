import sys
import numpy as np


def find_pages(words, lens, V, queries, k1, b, top):
    N = len(lens)
    page = np.repeat(np.arange(N), lens)
    f = np.bincount(page * V + words, minlength=N * V).reshape(N, V)
    having = (f > 0).sum(axis=0)
    rare = np.log(1 + (N - having + 0.5) / (having + 0.5))
    mean = max(lens.sum(), 1) / N
    size = k1 * (1 - b + b * lens / mean)
    below = np.where(f > 0, f + size[:, None], 1.0)
    with np.errstate(all="ignore"):
        gain = rare * f * (k1 + 1) / (f + size[:, None])
    out = []
    for query in queries:
        score = np.round(gain[:, query].sum(axis=1), 9)
        order = np.argsort(-score, kind="stable")[:top]
        order = order[score[order] > 0]
        out.append((order, score[order]))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, V, q, top = (int(x) for x in data[at:at + 4])
        k1, b = float(data[at + 4]), float(data[at + 5])
        at += 6
        lists = []
        for _ in range(N + q):
            size = int(data[at])
            lists.append(np.array(data[at + 1:at + 1 + size], dtype=np.int64))
            at += 1 + size
        lens = np.array([len(p) for p in lists[:N]], dtype=np.int64)
        for pages, scores in find_pages(np.concatenate(lists[:N]), lens, V, lists[N:], k1, b, top):
            print(" ".join([str(len(pages))] + ["%d %.6f" % (i, s) for i, s in zip(pages, scores)]))


main()
