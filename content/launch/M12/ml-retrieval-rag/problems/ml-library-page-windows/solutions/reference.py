import sys
import numpy as np


def cut_page(tokens, size, overlap):
    n = len(tokens)
    if n == 0:
        return np.zeros(0, dtype=np.int64), np.zeros((0, size), dtype=np.int64)
    step = size - overlap
    left = max(0, n - size)
    m = 1 + (left + step - 1) // step
    starts = np.arange(m) * step
    places = starts[:, None] + np.arange(size)
    table = np.where(places < n, tokens[np.minimum(places, n - 1)], -1)
    return starts, table


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, size, overlap = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        tokens = np.array(data[at:at + n], dtype=np.int64)
        at += n
        starts, table = cut_page(tokens, size, overlap)
        out.append(str(len(starts)))
        for start, row in zip(starts.tolist(), table.tolist()):
            out.append("%d %s" % (start, " ".join(map(str, row))))
    print("\n".join(out))


main()
