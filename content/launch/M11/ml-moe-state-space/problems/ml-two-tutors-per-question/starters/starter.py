import sys
import numpy as np


def ask_tutors(X, R, T, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        block = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return block

    for _ in range(int(data[0])):
        n, d, count, m, k = (int(v) for v in data[at:at + 5])
        at += 5
        X, R, T = take(n, d), take(d, count), take(count, d, m)
        chosen, answers = ask_tutors(X, R, T, k)
        for row, answer in zip(np.asarray(chosen).tolist(), np.asarray(answers).tolist()):
            print(" ".join(str(int(e)) for e in row), " ".join("%.6f" % v for v in answer))


main()
