import sys
import numpy as np


def loss_and_push(emit, trans, tags, lengths):
    return 0.0, np.zeros(emit.shape), np.zeros(trans.shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        B, T, K = (int(x) for x in data[at:at + 3])
        at += 3
        lengths = np.array(data[at:at + B], dtype=np.int64)
        at += B
        trans = np.array(data[at:at + K * K], dtype=np.float64).reshape(K, K)
        at += K * K
        tags = np.array(data[at:at + B * T], dtype=np.int64).reshape(B, T)
        at += B * T
        emit = np.array(data[at:at + B * T * K], dtype=np.float64).reshape(B, T, K)
        at += B * T * K
        loss, g_emit, g_trans = loss_and_push(emit, trans, tags, lengths)
        out.append("%.6f" % loss)
        for row in g_trans:
            out.append(" ".join("%.6f" % v for v in row))
        for row in g_emit.reshape(B * T, K):
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
