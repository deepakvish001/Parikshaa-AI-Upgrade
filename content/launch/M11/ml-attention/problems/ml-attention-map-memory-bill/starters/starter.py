import sys
import numpy as np


def attention_bill(batch, heads, layers, n, d, dtype):
    pass


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        row = data[1 + 6 * c:7 + 6 * c]
        work, room = attention_bill(*[int(x) for x in row[:5]], row[5])
        print("%d %d" % (work, room))


main()
