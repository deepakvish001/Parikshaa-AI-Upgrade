import sys
import numpy as np


def partner_loss(A, B, ida, idb, heat):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, dim, heat = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        ida = np.array(data[at:at + n], dtype=np.int64)
        at += n
        idb = np.array(data[at:at + m], dtype=np.int64)
        at += m
        A = np.array(data[at:at + n * dim], dtype=np.float64).reshape(n, dim)
        at += n * dim
        B = np.array(data[at:at + m * dim], dtype=np.float64).reshape(m, dim)
        at += m * dim
        loss, ga, gb = partner_loss(A, B, ida, idb, heat)
        print("%.8f" % loss)
        for table in (ga, gb):
            for row in table:
                print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
