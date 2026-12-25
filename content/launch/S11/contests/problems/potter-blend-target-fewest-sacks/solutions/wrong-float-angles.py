import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[:3]
    angles = []
    for x, y in zip(data[3::2], data[4::2]):
        if x == X and y == Y:
            print(1)
            return
        angles.append(math.atan2(y - Y, x - X))
    angles.sort()
    for a in angles:
        want = a + math.pi if a <= 0 else a - math.pi
        i = bisect.bisect_left(angles, want - 1e-9)
        if i < len(angles) and angles[i] <= want + 1e-9:
            print(2)
            return
    gaps = [angles[i] - angles[i - 1] for i in range(1, len(angles))]
    gaps.append(angles[0] + 2 * math.pi - angles[-1])
    print(-1 if max(gaps) >= math.pi else 3)


import bisect
import math

main()
