import sys
import numpy as np


def shuffle_together(names, marks, seed):
    rng = np.random.default_rng(seed)
    return names[rng.permutation(len(names))], marks[rng.permutation(len(names))]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, seed = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        table = np.array(data[at:at + n * (d + 1)]).reshape(n, d + 1)
        at += n * (d + 1)
        names, marks = table[:, 0], table[:, 1:].astype(np.int64)
        new_names, new_marks = shuffle_together(names, marks, seed)
        for name, row in zip(new_names, new_marks):
            print(name, " ".join(str(int(x)) for x in row))


main()
