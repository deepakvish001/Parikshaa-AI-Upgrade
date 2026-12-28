import sys
import numpy as np


def shrinking_run(tokens, lengths, W, U, b):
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
