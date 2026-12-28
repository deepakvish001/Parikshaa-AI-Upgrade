import sys
import numpy as np


def hidden_loss(tiles, noise, keep, enc, hole, dec):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, P, keep, d = [int(x) for x in data[at:at + 4]]
        at += 4
        parts = []
        for shape in ((N,), (N, P), (keep, d), (d,), (d, P)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        noise, tiles, enc, hole, dec = parts
        hidden, loss = hidden_loss(tiles, noise, keep, enc, hole, dec)
        print(" ".join(str(int(x)) for x in hidden))
        print("%.6f" % loss)


main()
