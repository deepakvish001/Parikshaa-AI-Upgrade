import sys
import numpy as np


def fault_chances(start, hit, false, which, rang):
    p, out = start, []
    for j, r in zip(which, rang):
        a = p * (hit[j] if r else 1 - hit[j])
        b = (1 - p) * (false[j] if r else 1 - false[j])
        p = a / (a + b)
        out.append(p)
    return np.array(out)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        start, s, n = float(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        hit = np.array(data[at:at + s], dtype=np.float64)
        false = np.array(data[at + s:at + 2 * s], dtype=np.float64)
        at += 2 * s
        which = np.array(data[at:at + n], dtype=np.int64)
        rang = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        print(" ".join("%.6f" % x for x in fault_chances(start, hit, false, which, rang)))


main()
