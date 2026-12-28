import sys
import numpy as np


def attention_bill(batch, heads, layers, n, d, dtype):
    each = np.dtype(dtype).itemsize
    work = 4 * n * d * d + 2 * n * n * d
    cells = heads * n * n
    a = np.array([batch, layers, 2, n, d, 2 * d + n], dtype=np.int64)
    b = np.array([batch, layers, heads, n, n, each], dtype=np.int64)
    return int(a.prod()), int(b.prod())


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        row = data[1 + 6 * c:7 + 6 * c]
        work, room = attention_bill(*[int(x) for x in row[:5]], row[5])
        print("%d %d" % (work, room))


main()
