import sys
import numpy as np


def read_run(train_ids, test_ids, truth, guess):
    familiar = np.isin(test_ids, train_ids)
    right = truth == guess
    first = np.zeros(len(test_ids), dtype=bool)
    first[np.unique(test_ids, return_index=True)[1]] = True
    familiar = familiar & first
    new = ~familiar
    honest = right[new].mean() if new.any() else -1.0
    both = np.unique(test_ids[familiar])
    return int(familiar.sum()), right.mean(), honest, both


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (a, b, b, b):
            parts.append(data[at:at + size])
            at += size
        familiar, whole, honest, both = read_run(*parts)
        print("%d %.6f %.6f" % (familiar, whole, honest))
        print(" ".join(map(str, [len(both)] + np.asarray(both).tolist())))


main()
