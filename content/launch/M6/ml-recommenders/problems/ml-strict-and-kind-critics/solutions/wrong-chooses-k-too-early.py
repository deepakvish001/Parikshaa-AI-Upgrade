import sys
import numpy as np


def guess_stars(ratings, critic, film, k):
    R = ratings.astype(np.float64)
    B = R > 0
    count = B.sum(axis=1)
    mean = np.where(count > 0, R.sum(axis=1) / np.maximum(count, 1), R.sum() / B.sum())
    D = np.where(B, R - mean[:, None], 0.0)
    top = D @ D.T
    left = (D * D) @ B.T.astype(np.float64)
    bottom = np.sqrt(left * left.T)
    like = np.zeros_like(top)
    np.divide(top, bottom, out=like, where=bottom > 0)
    like = np.round(like, 9)
    guesses = np.empty(len(critic))
    for i, (u, f) in enumerate(zip(critic, film)):
        others = np.flatnonzero((np.arange(len(R)) != u) & (like[u] > 0))
        near = others[np.argsort(-like[u, others], kind="stable")[:k]]
        near = near[B[near, f]]
        guesses[i] = mean[u]
        if len(near) > 0:
            weight = like[u, near]
            guesses[i] += weight @ D[near, f] / weight.sum()
    return np.clip(guesses, 1.0, 5.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        critics, films, q, k = (int(x) for x in data[at:at + 4])
        at += 4
        ratings = np.array(data[at:at + critics * films], dtype=np.int64).reshape(critics, films)
        at += critics * films
        asked = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        guesses = guess_stars(ratings, asked[:, 0], asked[:, 1], k)
        print(" ".join("%.8f" % g for g in guesses))


main()
