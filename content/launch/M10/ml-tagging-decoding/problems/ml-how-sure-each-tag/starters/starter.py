import sys
import numpy as np


def tag_chances(start, stop, trans, emit):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        T, K = int(data[at]), int(data[at + 1])
        at += 2
        nums = np.array(data[at:at + K * (2 + K + T)], dtype=np.float64).reshape(2 + K + T, K)
        at += K * (2 + K + T)
        log_z, chance = tag_chances(nums[0].copy(), nums[1].copy(), nums[2:2 + K].copy(), nums[2 + K:].copy())
        out.append("%.6f" % log_z)
        for row in chance:
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
