import sys
import numpy as np


def search_book(recipes, questions, k):
    N = recipes.shape[0]
    holders = (recipes > 0).sum(axis=0)
    rarity = np.log((N + 1) / (holders + 0.5))

    def unit(counts):
        rows = np.log1p(counts) * rarity
        size = np.sqrt((rows * rows).sum(axis=1, keepdims=True))
        return rows / np.where(size > 0, size, 1.0)

    plain = np.log1p(questions)
    size = np.sqrt((plain * plain).sum(axis=1, keepdims=True))
    match = plain / np.where(size > 0, size, 1.0) @ unit(recipes).T
    order = np.argsort(-np.round(match, 9), axis=1, kind="stable")[:, :k]
    return order, np.take_along_axis(match, order, axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, V, Q, k = (int(x) for x in data[at:at + 4])
        at += 4
        recipes = np.array(data[at:at + N * V], dtype=np.int64).reshape(N, V)
        at += N * V
        questions = np.array(data[at:at + Q * V], dtype=np.int64).reshape(Q, V)
        at += Q * V
        ids, matches = search_book(recipes, questions, k)
        for row, values in zip(ids.tolist(), matches.tolist()):
            print(" ".join("%d %.6f" % (d, x) for d, x in zip(row, values)))


main()
