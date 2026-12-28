import sys
import numpy as np


def read_board(L, limit, jump, share):
    names = np.full(len(L), "ok", dtype=object)
    steps = np.zeros(len(L), dtype=int)

    flat = L.min(axis=1) > (1 - share) * L[:, 0]
    names[flat] = "flat"

    jumps = L[:, 1:] > jump * L[:, :-1]
    spiky = jumps.any(axis=1)
    names[spiky] = "spiky"
    steps[spiky] = 2 + jumps.argmax(axis=1)[spiky]

    bad = L > limit
    bad[:, -1] |= np.isnan(L[:, -1])
    blown = bad.any(axis=1)
    names[blown] = "blown"
    steps[blown] = 1 + bad.argmax(axis=1)[blown]
    return names, steps


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, n, limit = int(data[at]), int(data[at + 1]), int(data[at + 2])
        jump, share = float(data[at + 3]), float(data[at + 4])
        at += 5
        L = np.array(data[at:at + r * n], dtype=np.float64).reshape(r, n)
        at += r * n
        names, steps = read_board(L, limit, jump, share)
        for name, step in zip(names, steps):
            print("%s %d" % (name, step))


main()
