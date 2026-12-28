import sys
import numpy as np


def turn_knobs(mix, knobs, side):
    if len(knobs) != mix.shape[1]:
        return mix * knobs[:, None]
    return mix * knobs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, side = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        mix = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        size = m if side == "L" else n
        knobs = np.array(data[at:at + size], dtype=np.float64)
        at += size
        old_mix, old_knobs = mix.copy(), knobs.copy()
        new = turn_knobs(mix, knobs, side)
        if not (np.array_equal(mix, old_mix) and np.array_equal(knobs, old_knobs)):
            print("the inputs were changed")
        print("\n".join(" ".join("%.6f" % v for v in row) for row in new))


main()
