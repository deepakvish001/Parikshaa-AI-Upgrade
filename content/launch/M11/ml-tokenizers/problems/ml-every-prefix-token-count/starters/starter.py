import sys
import numpy as np


def meter_readings(text, left, right, base):
    pass


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, base = (int(v) for v in data[at:at + 3])
        at += 3
        text = data[at:at + n].copy()
        at += n
        table = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        out = meter_readings(text, table[:, 0].copy(), table[:, 1].copy(), base)
        print(" ".join(map(str, out.tolist())))


main()
