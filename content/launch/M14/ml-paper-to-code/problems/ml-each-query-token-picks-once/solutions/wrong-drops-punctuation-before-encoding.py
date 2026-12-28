import sys
import numpy as np


def encode(tokens, E, P):
    x = E[tokens] + P[:len(tokens)]
    return x / np.sqrt((x ** 2).sum(axis=1, keepdims=True))


def build_index(docs, E, P, punct):
    sizes = np.array([len(doc) for doc in docs])
    words = np.concatenate(docs)
    owner = np.repeat(np.arange(len(docs)), sizes)
    keep = ~np.isin(words, punct)
    vectors = np.concatenate([encode(doc[~np.isin(doc, punct)], E, P) for doc in docs])
    return vectors, owner[keep]


def search(vectors, owner, query, E, P, nq, k):
    if len(owner) == 0:
        return owner, np.zeros(0)
    full = np.zeros(nq, dtype=np.int64)
    cut = query[:nq]
    full[:len(cut)] = cut
    match = encode(full, E, P) @ vectors.T
    starts = np.flatnonzero(np.append(True, owner[1:] != owner[:-1]))
    score = np.maximum.reduceat(match, starts, axis=1).sum(axis=0)
    best = np.argsort(-np.round(score, 9), kind="stable")[:k]
    return owner[starts][best], score[best]


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(size, kind=np.int64):
        nonlocal at
        at += size
        return np.array(data[at - size:at], dtype=kind)

    for _ in range(int(data[0])):
        V, d, M, docs, queries, nq, k, marks = map(int, take(8))
        punct = take(marks)
        E, P = take(V * d, np.float64).reshape(V, d), take(M * d, np.float64).reshape(M, d)
        texts = [take(int(take(1)[0])) for _ in range(docs)]
        vectors, owner = build_index(texts, E, P, punct)
        print(len(owner))
        for _ in range(queries):
            ids, scores = search(vectors, owner, take(int(take(1)[0])), E, P, nq, k)
            print(len(ids), *[int(i) for i in ids])
            print(" ".join("%.8f" % s for s in scores))


main()
