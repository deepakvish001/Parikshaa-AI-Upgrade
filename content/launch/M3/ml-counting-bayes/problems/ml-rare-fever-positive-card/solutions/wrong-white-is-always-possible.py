import sys
import numpy as np


def after_card(ill, hit, alarm):
    def ill_given(from_ill, from_well):
        part = ill * from_ill
        total = part + (1 - ill) * from_well
        seen = total > 0
        out = np.full(len(ill), -1.0)
        out[seen] = part[seen] / total[seen]
        return out

    red = ill_given(hit, alarm)
    part = ill * (1 - hit)
    white = part / (part + (1 - ill) * (1 - alarm))
    return red, white


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        table = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(n, 3)
        at += 3 * n
        red, white = after_card(table[:, 0], table[:, 1], table[:, 2])
        for r, w in zip(red, white):
            out.append("%.6f %.6f" % (r, w))
    print("\n".join(out))


main()
