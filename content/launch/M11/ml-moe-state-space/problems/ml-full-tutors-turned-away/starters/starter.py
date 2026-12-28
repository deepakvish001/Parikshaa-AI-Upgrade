import sys
import numpy as np


def seat_questions(X, S, A, H, k, percent):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, E, k, percent = (int(v) for v in data[at:at + 5])
        at += 5
        X, S, A, H = take(n, d), take(n, E), take(E, d), take(E, d)
        seats, dropped, alone, Y = seat_questions(X, S, A, H, k, percent)
        print(int(seats), *[int(v) for v in dropped])
        print(len(alone), *[int(v) for v in alone])
        for row in np.asarray(Y).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
