import sys
import numpy as np


def few_bit_cache(Q, K, V, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, b = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for width in (d, d, m):
            tables.append(np.array(data[at:at + n * width], dtype=np.float64).reshape(n, width))
            at += n * width
        outputs, worst = few_bit_cache(tables[0], tables[1], tables[2], b)
        for row in outputs:
            print(" ".join("%.6f" % x for x in row))
        print("%.6f" % worst)


main()
