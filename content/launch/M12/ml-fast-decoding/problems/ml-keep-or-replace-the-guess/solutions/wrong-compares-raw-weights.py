import sys
import numpy as np


def check_guesses(P, Q, guess, u, r):
    B, k = guess.shape
    p = P / P.sum(axis=2, keepdims=True)
    q = Q / Q.sum(axis=2, keepdims=True)
    at = guess[:, :, None]
    p_x = np.take_along_axis(p[:, :k], at, axis=2)[:, :, 0]
    q_x = np.take_along_axis(q, at, axis=2)[:, :, 0]
    ok = u < np.take_along_axis(P[:, :k], at, axis=2)[:, :, 0] / np.take_along_axis(Q, at, axis=2)[:, :, 0]
    # a closing column that always refuses: the place of the first refusal is the number kept
    kept = np.argmin(np.hstack([ok, np.zeros((B, 1), dtype=bool)]), axis=1)
    b = np.arange(B)
    q_more = np.concatenate([q, np.zeros((B, 1, q.shape[2]))], axis=1)
    left = np.maximum(p[b, kept] - q_more[b, kept], 0.0)
    chance = left / left.sum(axis=1, keepdims=True)
    run = np.cumsum(chance, axis=1)
    token = np.argmax(run > r[:, None], axis=1)
    return kept, token, chance[b, token]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        B, k, V = (int(x) for x in data[at:at + 3])
        at += 3
        size = (2 * k + 1) * V + 2 * k + 1
        block = data[at:at + B * size].reshape(B, size)
        at += B * size
        rows = block[:, :(2 * k + 1) * V].reshape(B, 2 * k + 1, V).astype(np.int64)
        rest = block[:, (2 * k + 1) * V:]
        kept, token, chance = check_guesses(rows[:, :k + 1], rows[:, k + 1:], rest[:, :k].astype(np.int64), rest[:, k:2 * k], rest[:, 2 * k])
        for b in range(B):
            print("%d %d %.6f" % (kept[b], token[b], chance[b]))


main()
