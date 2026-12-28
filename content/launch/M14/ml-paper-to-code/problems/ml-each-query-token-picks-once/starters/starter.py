import sys
import numpy as np


def encode(tokens, E, P):
    return np.zeros((len(tokens), E.shape[1]))


def build_index(docs, E, P, punct):
    return np.zeros((0, E.shape[1])), np.zeros(0, dtype=np.int64)


def search(vectors, owner, query, E, P, nq, k):
    return np.zeros(0, dtype=np.int64), np.zeros(0)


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
