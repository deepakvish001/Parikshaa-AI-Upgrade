import sys
import numpy as np


def write_closed(start, vocab, scores):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, V = int(data[at]), int(data[at + 1])
        start = "" if data[at + 2] == "-" else data[at + 2]
        vocab = data[at + 3:at + 3 + V]
        at += 3 + V
        scores = np.array(data[at:at + T * (V + 1)], dtype=np.int64).reshape(T, V + 1)
        at += T * (V + 1)
        chosen, counts = write_closed(start, vocab, scores)
        print(" ".join(str(int(x)) for x in chosen))
        print(" ".join(str(int(x)) for x in counts))


main()
