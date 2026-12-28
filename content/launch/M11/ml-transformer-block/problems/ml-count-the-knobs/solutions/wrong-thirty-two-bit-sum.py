import sys
import numpy as np


def count_knobs(vocab, ctx, d, layers, heads, hidden, bias, tied):
    words = vocab * d
    places = ctx * d
    attention = layers * 4 * (d * d + bias * d)
    forward = layers * (2 * d * hidden + bias * (hidden + d))
    norms = (2 * layers + 1) * (d + bias * d)
    output = 0 if tied else d * vocab
    parts = [words, places, attention, forward, norms, output]
    with np.errstate(all="ignore"):
        return parts + [int(np.array(parts, dtype=np.int64).astype(np.int32).sum(dtype=np.int32))]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for c in range(data[0]):
        print(*[int(v) for v in count_knobs(*data[1 + 8 * c:9 + 8 * c])])


main()
