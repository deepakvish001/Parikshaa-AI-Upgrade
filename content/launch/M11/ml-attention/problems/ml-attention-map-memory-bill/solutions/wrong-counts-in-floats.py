import sys
import numpy as np


def attention_bill(batch, heads, layers, n, d, dtype):
    each = np.dtype(dtype).itemsize
    work = 4 * n * d * d + 2 * heads * n * n * (d / heads)
    cells = heads * n * n
    return batch * layers * work, batch * layers * cells * each


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        row = data[1 + 6 * c:7 + 6 * c]
        work, room = attention_bill(*[int(x) for x in row[:5]], row[5])
        print("%d %d" % (work, room))


main()
