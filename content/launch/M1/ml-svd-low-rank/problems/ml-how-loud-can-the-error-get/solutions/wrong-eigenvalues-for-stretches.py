import sys
import numpy as np


def check_log(A, e_in, e_out):
    s = np.sort(np.abs(np.linalg.eigvals(A)))[::-1]
    if s[-1] <= 1e-10 * s[0]:
        return np.inf, np.ones(len(e_in), dtype=bool)
    worst = s[0] / s[-1]
    room = worst * (1 + 1e-9)
    return worst, (e_out <= room * e_in) & (e_in <= room * e_out)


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
