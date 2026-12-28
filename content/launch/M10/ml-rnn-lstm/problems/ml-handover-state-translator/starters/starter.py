import sys
import numpy as np


def handover(src, src_len, tgt, tgt_len, truth, go, enc, dec):
    pass


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, S, M, H = (int(v) for v in take(4))
        P, D, K, G, go = (int(v) for v in take(5))
        src_len, tgt_len = take(N, kind=np.int64), take(N, kind=np.int64)
        src = take(N, S, kind=np.int64)
        tgt = take(N, M, kind=np.int64)
        truth = take(N, M, kind=np.int64)
        enc = (take(P, D), take(D, H), take(H, H), take(H))
        dec = (take(K, G), take(G, H), take(H, H), take(H), take(H, K), take(K))
        loss, picks = handover(src, src_len, tgt, tgt_len, truth, go, enc, dec)
        print("%.6f" % loss)
        for row in picks:
            print(" ".join(str(int(v)) for v in row))


main()
