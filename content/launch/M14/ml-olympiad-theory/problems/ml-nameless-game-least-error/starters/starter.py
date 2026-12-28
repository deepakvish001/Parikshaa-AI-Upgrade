import sys
import numpy as np


def error_facts(N):
    return 0.0, 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        K, R = int(data[at]), int(data[at + 1])
        at += 2
        N = data[at:at + K * R].reshape(K, R).copy()
        at += K * R
        print("%.7f %.7f %.7f %.7f" % error_facts(N))


main()
