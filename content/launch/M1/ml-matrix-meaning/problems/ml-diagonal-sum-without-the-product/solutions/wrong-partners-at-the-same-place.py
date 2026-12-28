import sys
import numpy as np


def total_pay(A, B):
    p, q = A.shape
    total = float(np.sum(A * B.reshape(p, q)))
    return total, p * p * q - p * q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + p * q], dtype=np.float64).reshape(p, q)
        at += p * q
        B = np.array(data[at:at + p * q], dtype=np.float64).reshape(q, p)
        at += p * q
        total, saved = total_pay(A, B)
        print("%.4f %d" % (total, saved))


main()
