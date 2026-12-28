import sys
import numpy as np


def log_sum(a, axis):
    top = a.max(axis=axis, keepdims=True)
    return np.squeeze(top, axis=axis) + np.log(np.exp(a - top).sum(axis=axis))


def tag_chances(start, stop, trans, emit):
    T, K = emit.shape
    left = np.zeros((T, K))
    right = np.zeros((T, K))
    left[0] = start + emit[0]
    for t in range(1, T):
        left[t] = emit[t] + log_sum(left[t - 1][:, None] + trans, 0)
    right[T - 1] = stop
    for t in range(T - 2, -1, -1):
        right[t] = log_sum(trans + (emit[t + 1] + right[t + 1])[None, :], 1)
    log_z = float(log_sum(left[T - 1] + stop, 0))
    return log_z, np.exp(emit - log_sum(emit, 1)[:, None])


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
