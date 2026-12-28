import sys
import numpy as np


def agent_loss(logits, tokens, by_agent):
    top = logits.max(axis=2, keepdims=True)
    logp = logits - top - np.log(np.exp(logits - top).sum(axis=2, keepdims=True))
    picked = np.take_along_axis(logp[:, :-1], tokens[:, 1:, None], axis=2)[:, :, 0]
    mask = by_agent[:, 1:]
    count = mask.sum()
    if count == 0:
        return 0.0
    each = mask.sum(axis=1)
    return (-(picked * mask).sum(axis=1)[each > 0] / each[each > 0]).mean()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, V = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        tokens = np.array(data[at:at + B * T], dtype=np.int64).reshape(B, T)
        at += B * T
        by_agent = np.array(data[at:at + B * T], dtype=np.int64).reshape(B, T)
        at += B * T
        logits = np.array(data[at:at + B * T * V], dtype=np.float64).reshape(B, T, V)
        at += B * T * V
        print("%.9f" % (agent_loss(logits, tokens, by_agent) + 0.0))


main()
