import sys
import numpy as np


def filled_rows_bill(logits, label, blank):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, blank = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        logits = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        label = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loss, slope = filled_rows_bill(logits, label, blank)
        print("%.8f" % loss)
        for row in slope.tolist():
            print(" ".join("%.8f" % v for v in row))


main()
