import sys
import numpy as np


def release_gate(old, new, tags, alpha):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, q, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = np.array(data[at:at + (s + 2) * q], dtype=np.int64).reshape(s + 2, q)
        at += (s + 2) * q
        raised, gain, say = release_gate(rows[0], rows[1], rows[2:], alpha)
        print(" ".join("%.9f" % v for v in raised))
        print("%.9f %s" % (gain, say))


main()
