import sys
import numpy as np


def fair_centre_loss(teacher, student, Tt, Ts):
    # TODO: your code here
    return np.zeros(teacher.shape[2]), 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        Tt, Ts = float(data[at + 3]), float(data[at + 4])
        at += 5
        size = (2 + V) * n * K
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(2 + V, n, K)
        at += size
        c, loss = fair_centre_loss(rows[:2], rows[2:], Tt, Ts)
        print(" ".join("%.8f" % v for v in c))
        print("%.8f" % loss)


main()
