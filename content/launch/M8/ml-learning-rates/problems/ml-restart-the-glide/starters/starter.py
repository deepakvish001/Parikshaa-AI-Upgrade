import sys
import numpy as np


def glide_again(high, low, first, mult, fade, asked):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        high, low, first, mult, fade, q = data[at:at + 6]
        at += 6
        asked = np.array(data[at:at + int(q)], dtype=np.int64)
        at += int(q)
        rounds, rates = glide_again(float(high), float(low), int(first), int(mult), float(fade), asked)
        for c, r in zip(rounds.tolist(), rates.tolist()):
            out.append("%d %.9f" % (c, r))
    print("\n".join(out))


main()
