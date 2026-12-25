import numpy as np


def register_marks(scores):
    return np.floor(scores).astype(np.int64)


def main():
    for _ in range(int(input())):
        input()
        scores = np.array(input().split(), dtype=np.int64) / 4
        before = scores.copy()
        register = register_marks(scores)
        if not isinstance(register, np.ndarray) or register.dtype != np.int64 or register.shape != scores.shape:
            print("not an int64 array of the same length")
            continue
        if not np.array_equal(scores, before):
            print("scores were changed")
            continue
        print(*register.tolist())
        print("%.2f" % (scores - register).sum())


main()
