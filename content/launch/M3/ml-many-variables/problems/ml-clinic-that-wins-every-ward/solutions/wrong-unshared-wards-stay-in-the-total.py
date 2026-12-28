import sys
import numpy as np


def compare_clinics(seen_a, well_a, seen_b, well_b):
    all_a = well_a.sum() / seen_a.sum()
    all_b = well_b.sum() / seen_b.sum()
    both = (seen_a > 0) & (seen_b > 0)
    if not both.any():
        return all_a, all_b, 0.0, 0.0, 0
    sa, sb = seen_a[both], seen_b[both]
    weight = (sa + sb) / (seen_a + seen_b).sum()
    mix_a = weight @ (well_a[both] / sa)
    mix_b = weight @ (well_b[both] / sb)
    plain, fair = all_a - all_b, mix_a - mix_b
    flip = min(plain, fair) < -1e-9 and max(plain, fair) > 1e-9
    return all_a, all_b, mix_a, mix_b, int(flip)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        g = int(data[at])
        at += 1
        parts = [data[at + i * g:at + (i + 1) * g].copy() for i in range(4)]
        at += 4 * g
        print("%.6f %.6f %.6f %.6f %d" % tuple(compare_clinics(*parts)))


main()
