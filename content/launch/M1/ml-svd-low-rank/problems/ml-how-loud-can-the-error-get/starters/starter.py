import sys
import numpy as np


def check_log(A, e_in, e_out):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        e_in = np.array(data[at:at + q], dtype=np.float64)
        at += q
        e_out = np.array(data[at:at + q], dtype=np.float64)
        at += q
        worst, possible = check_log(A, e_in, e_out)
        print("%.6f" % worst)
        print(" ".join("ok" if p else "no" for p in possible))


main()
