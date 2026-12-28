import sys
import numpy as np


def ring_state(buffers, sizes, s):
    k = len(sizes)
    now = buffers.copy()
    sizes = np.array([len(p) for p in np.array_split(buffers[0], k)])
    ends = np.cumsum(sizes)
    carried = np.zeros(k, dtype=np.int64)
    for r in range(s):
        for i in range(k):
            piece = (i - r) % k
            place = slice(ends[piece] - sizes[piece], ends[piece])
            to = (i + 1) % k
            if r < k - 1:
                now[to, place] += now[i, place]
            else:
                now[to, place] = now[i, place]
            carried[i] += sizes[piece]
    return now, carried


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, n, s = (int(v) for v in data[at:at + 3])
        at += 3
        sizes = np.array(data[at:at + k], dtype=np.int64)
        at += k
        buffers = np.array(data[at:at + k * n], dtype=np.float64).reshape(k, n)
        at += k * n
        state, carried = ring_state(buffers, sizes, s)
        out += [" ".join("%.6f" % v for v in row) for row in state]
        out.append(" ".join(str(int(v)) for v in carried))
    print("\n".join(out))


main()
