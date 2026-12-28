import sys
import numpy as np


def places(values):
    out = np.empty(len(values))
    for i, value in enumerate(values):
        out[i] = (values < value).sum() + ((values == value).sum() + 1) / 2
    return out


def order_match(rain, delay):
    a = places(rain)
    b = places(delay)
    a = a - a.mean()
    b = b - b.mean()
    down = np.sqrt((a @ a) * (b @ b))
    return a @ b / down if down > 0 else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rain = np.array(data[at:at + n], dtype=np.float64)
        at += n
        delay = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%.6f" % order_match(rain, delay))


main()
