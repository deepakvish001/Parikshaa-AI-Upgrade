import sys
import re
import numpy as np


def sort_texts(texts, labels, K, alpha, new):
    cut = re.compile("[a-z0-9]+").findall
    ids, word, folder = {}, [], []
    for text, c in zip(texts, labels):
        for w in cut(text.lower()):
            word.append(ids.setdefault(w, len(ids)))
            folder.append(c)
    for text in new:
        for w in cut(text.lower()):
            ids.setdefault(w, len(ids))
    V = len(ids)
    cell = np.array(folder) * V + np.array(word)
    count = np.bincount(cell, minlength=K * V).reshape(K, V)
    logp = np.log((count + alpha) / (count.sum(axis=1, keepdims=True) + alpha * V))
    size = np.bincount(labels, minlength=K)
    with np.errstate(divide="ignore"):
        share = np.log(size / len(texts))

    known, owner, skipped = [], [], []
    for i, text in enumerate(new):
        words = cut(text.lower())
        have = [ids[w] for w in words if w in ids]
        known += have
        owner += [i] * len(have)
        skipped.append(len(words) - len(have))
    known, owner = np.array(known, dtype=np.int64), np.array(owner, dtype=np.int64)
    scores = np.zeros((len(new), K))
    for c in range(K):
        scores[:, c] = share[c] + np.bincount(owner, weights=logp[c][known], minlength=len(new))
    top = scores.max(axis=1, keepdims=True)
    pick = np.argmax(scores >= top - 1e-9, axis=1)
    return pick, scores[np.arange(len(new)), pick], skipped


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
