import sys
import numpy as np


def repair_table(table, policy):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        policy = data[at:at + c]
        at += c
        table = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        result = repair_table(table, policy)
        print(result.shape[0], result.shape[1])
        for row in result.tolist():
            print(" ".join("%.6f" % x for x in row))


main()
