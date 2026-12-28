import sys
import numpy as np


def match_and_name(photos, captions, field, s, cap, prompts):
    def unit(v):
        return v / np.sqrt((v * v).sum(axis=-1, keepdims=True))

    def log_softmax(x, axis):
        x = x - x.max(axis=axis, keepdims=True)
        return x - np.log(np.exp(x).sum(axis=axis, keepdims=True))

    alpha = min(np.exp(s), cap)
    p, c = unit(photos), unit(captions)
    scores = alpha * (p @ c.T)
    right = (field[:, None] == field[None, :]).astype(np.float64)
    right = right / right.sum(axis=1, keepdims=True)
    by_photo = -(right * log_softmax(scores, 1)).sum() / len(p)
    by_caption = -(right * log_softmax(scores.T, 1)).sum() / len(p)

    crops = unit(unit(prompts).mean(axis=1))
    near = p @ crops.T
    names = np.argmax(near >= near.max(axis=1, keepdims=True) - 1e-9, axis=1)
    sure = np.exp(log_softmax(alpha * near, 1))[np.arange(len(p)), names]
    return (by_photo + by_caption) / 2, names, sure


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, m = (int(x) for x in data[at:at + 4])
        s, cap = float(data[at + 4]), float(data[at + 5])
        at += 6
        field = np.array(data[at:at + n], dtype=np.int64)
        at += n
        size = (2 * n + k * m) * d
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(-1, d)
        at += size
        loss, names, sure = match_and_name(rows[:n], rows[n:2 * n], field, s, cap, rows[2 * n:].reshape(k, m, d))
        print("%.6f" % loss)
        print(" ".join("%d" % x for x in names))
        print(" ".join("%.6f" % x for x in sure))


main()
