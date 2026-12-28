import sys
import numpy as np


def shrinking_run(tokens, lengths, W, U, b):
    N = len(lengths)
    order = np.argsort(-lengths, kind="stable")
    falling = lengths[order]
    longest = int(falling[0])
    sizes = np.searchsorted(-falling, -np.arange(longest), side="left")
    starts = (np.cumsum(lengths) - lengths)[order]
    pack = np.concatenate([starts[:s] + t for t, s in enumerate(sizes)] + [np.zeros(0, dtype=np.int64)])
    pack = np.concatenate([np.arange(a, a + n) for a, n in zip(starts, falling)])
    drive = tokens[pack] @ W + b
    h = np.zeros((N, len(b)))
    at = 0
    for s in sizes:
        h[:s] = np.tanh(drive[at:at + s] + h[:s] @ U)
        at += s
    last = np.empty_like(h)
    last[order] = h
    saved = N * longest - int(lengths.sum())
    return order, sizes, pack, saved, last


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
        N, D, H = (int(v) for v in take(3))
        lengths = take(N, kind=np.int64)
        tokens = take(int(lengths.sum()), D)
        W, U, b = take(D, H), take(H, H), take(H)
        order, sizes, pack, saved, last = shrinking_run(tokens, lengths, W, U, b)
        print(" ".join(str(int(v)) for v in order))
        print(" ".join(str(int(v)) for v in [len(sizes), *sizes]))
        print(" ".join(str(int(v)) for v in [len(pack), *pack]))
        print(int(saved))
        for row in last:
            print(" ".join("%.6f" % v for v in row))


main()
