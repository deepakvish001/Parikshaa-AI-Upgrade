import sys
import numpy as np


def read_log(arrival, who, when):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        arrival = data[at:at + n].copy()
        who = data[at + n:at + n + m].copy()
        when = data[at + n + m:at + n + 2 * m].copy()
        at += n + 2 * m
        wait, gap, speed = read_log(arrival, who, when)
        for i in range(n):
            out.append("%.6f %.6f" % (wait[i], gap[i]))
        out.append("%.6f" % speed)
    print("\n".join(out))


main()
