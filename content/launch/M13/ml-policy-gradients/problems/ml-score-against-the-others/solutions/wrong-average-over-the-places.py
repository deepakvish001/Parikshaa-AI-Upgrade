import sys
import numpy as np


def slogan_lesson(logits, tokens, mask, group, reward):
    _, stall = np.unique(group, return_inverse=True)
    count = np.bincount(stall)
    total = np.bincount(stall, weights=reward)
    size = count[stall]
    others = (total[stall] - reward) / np.maximum(size - 1, 1)
    advantage = np.where(size > 1, reward - others, 0.0)
    stalls = max(int((count > 1).sum()), 1)
    weight = (advantage / (size * stalls))[:, None] * mask / np.maximum(mask.sum(axis=1, keepdims=True), 1)
    z = logits - logits.max(axis=2, keepdims=True)
    logp = z - np.log(np.exp(z).sum(axis=2, keepdims=True))
    written = np.where(mask == 1, tokens, 0)[:, :, None]
    loss = -float((weight * np.take_along_axis(logp, written, axis=2)[:, :, 0]).sum())
    grad = np.exp(logp) * weight[:, :, None]
    np.put_along_axis(grad, written, np.take_along_axis(grad, written, axis=2) - weight[:, :, None], axis=2)
    return advantage, loss, grad


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, T, V = (int(v) for v in data[at:at + 3])
        at += 3
        wide = 2 + 2 * T + T * V
        table = np.array(data[at:at + N * wide], dtype=np.float64).reshape(N, wide)
        at += N * wide
        tokens = table[:, 2:2 + T].astype(np.int64)
        mask = table[:, 2 + T:2 + 2 * T].astype(np.int64)
        logits = table[:, 2 + 2 * T:].reshape(N, T, V).copy()
        advantage, loss, grad = slogan_lesson(logits, tokens, mask, table[:, 0].astype(np.int64), table[:, 1].copy())
        print("%.6f" % (round(loss, 6) + 0.0))
        print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in advantage))
        for row in np.asarray(grad).reshape(N, T * V):
            print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row))


main()
