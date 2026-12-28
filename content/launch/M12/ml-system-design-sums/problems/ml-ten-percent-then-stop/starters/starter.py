import sys
import numpy as np


def watch_ramp(shares, total, base, bad, lift, a, b):
    return "WAIT", 0, 0, 0, 0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, n = int(data[at]), int(data[at + 1])
        lift, a, b = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        at += 5
        shares = np.array(data[at:at + s], dtype=np.int64)
        at += s
        total = np.array(data[at:at + n], dtype=np.int64)
        at += n
        base = np.array(data[at:at + n], dtype=np.float64)
        at += n
        f = int(data[at])
        bad = np.array(data[at + 1:at + 1 + f], dtype=np.int64)
        at += 1 + f
        print("%s %d %d %d %d %.6f" % watch_ramp(shares, total, base, bad, lift, a, b))


main()
