import sys
import numpy as np


def log_chances(z):
    z = z - z.max(axis=1, keepdims=True)
    return z - np.log(np.exp(z).sum(axis=1, keepdims=True))


def group_lesson(H, token, answer, group, reward, W, W_old, W_ref, clip, beta):
    _, g = np.unique(group, return_inverse=True)
    count = np.bincount(g)
    gap = reward - (np.bincount(g, weights=reward) / count)[g]
    spread = np.sqrt(np.bincount(g, weights=gap * gap) / count)[g]
    low, high = np.full(len(count), np.inf), np.full(len(count), -np.inf)
    np.minimum.at(low, g, reward)
    np.maximum.at(high, g, reward)
    mixed = (high > low)[g]
    A = np.where(mixed, gap / np.where(mixed, spread, 1.0), 0.0)[answer]

    share = 1.0 / (np.bincount(answer, minlength=len(group))[answer] * len(group))
    rows = np.arange(len(token))
    now = log_chances(H @ W)
    p = np.exp(now)
    r = np.exp(now[rows, token] - log_chances(H @ W_old)[rows, token])
    first, second = r * A, np.clip(r, 1 - clip, 1 + clip) * A
    ratio = (now - log_chances(H @ W_ref)) * mixed[answer][:, None]
    leash = (p * ratio).sum(axis=1)
    loss = float((share * (beta * leash - np.minimum(first, second))).sum())

    push = np.where(first <= second, first, 0.0)
    slope = beta * p * (ratio - leash[:, None]) + p * push[:, None]
    slope[rows, token] -= push
    return loss, H.T @ (slope * share[:, None])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, d, V, N = (int(x) for x in data[at:at + 4])
        clip, beta = float(data[at + 4]), float(data[at + 5])
        at += 6
        marks = np.array(data[at:at + 2 * N], dtype=np.float64).reshape(N, 2)
        at += 2 * N
        words = np.array(data[at:at + K * (2 + d)], dtype=np.float64).reshape(K, 2 + d)
        at += K * (2 + d)
        W = np.array(data[at:at + 3 * d * V], dtype=np.float64).reshape(3, d, V)
        at += 3 * d * V
        loss, grad = group_lesson(words[:, 2:].copy(), words[:, 1].astype(np.int64), words[:, 0].astype(np.int64), marks[:, 0].astype(np.int64), marks[:, 1].copy(), W[0], W[1], W[2], clip, beta)
        print("%.6f" % (round(float(loss), 6) + 0.0))
        print(" ".join("%.6f" % (round(float(x), 6) + 0.0) for x in np.asarray(grad).ravel()))


main()
