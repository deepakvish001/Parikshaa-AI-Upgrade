import sys
import numpy as np


def quality(scores, labels, k):
    n = len(scores)
    table = np.where(np.arange(n) < k, 1 / np.log2(np.arange(n) + 2.0), 0.0)
    order = np.argsort(-scores, kind="stable")
    D = np.empty(n)
    D[order] = table
    G = 2.0 ** labels - 1
    Z = float(np.sort(G)[::-1] @ (1 / np.log2(np.arange(n) + 2.0)))
    return D, Z, (float(G @ D) / Z if Z > 0 else 1.0)


def pushes(scores, labels, k, sigma):
    D, Z, ndcg = quality(scores, labels, k)
    if Z == 0:
        return np.zeros(len(scores)), np.zeros(len(scores)), ndcg
    G = 2.0 ** labels
    g, h = np.zeros(len(scores)), np.zeros(len(scores))
    for grade in range(1, 5):
        i, j = np.flatnonzero(labels == grade), np.flatnonzero(labels < grade)
        swap = (G[i, None] - G[j]) * np.abs(D[i, None] - D[j]) / Z
        p = 1 / (1 + np.exp(np.clip(sigma * (scores[i, None] - scores[j]), -300, 300)))
        push = sigma * p * swap
        bend = sigma * (1 - p) * push
        g[i] += push.sum(axis=1)
        g[j] -= push.sum(axis=0)
        h[i] += bend.sum(axis=1)
        h[j] += bend.sum(axis=0)
    return g, h, ndcg


def boost(scores, labels, sizes, leaves, M, k, sigma, rate, reg):
    scores = scores.copy()
    ends = np.cumsum(sizes)
    values, means, first = [], [], None
    for leaf in leaves:
        parts = [pushes(scores[e - n:e], labels[e - n:e], k, sigma) for n, e in zip(sizes, ends)]
        g = np.concatenate([p[0] for p in parts])
        h = np.concatenate([p[1] for p in parts])
        first = (g, h) if first is None else first
        means.append(np.mean([p[2] for p in parts]))
        value = np.bincount(leaf, g, M) / (np.bincount(leaf, h, M) + reg)
        values.append(value)
        scores += rate * value[leaf]
    means.append(np.mean([quality(scores[e - n:e], labels[e - n:e], k)[2] for n, e in zip(sizes, ends)]))
    return first[0], first[1], np.array(values), np.array(means)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        Q, M, rounds, k = [int(v) for v in head[:4]]
        sigma, rate, reg = [float(v) for v in head[4:]]
        sizes = np.array(rows[at + 1].split(), dtype=np.int64)
        labels = np.array(rows[at + 2].split(), dtype=np.int64)
        scores = np.array(rows[at + 3].split(), dtype=np.float64)
        leaves = np.array([row.split() for row in rows[at + 4:at + 4 + rounds]], dtype=np.int64)
        at += 4 + rounds
        g, h, values, means = boost(scores, labels, sizes, leaves, M, k, sigma, rate, reg)
        for row in [g, h] + list(values) + [means]:
            print(" ".join("%.8f" % v for v in row))


main()
