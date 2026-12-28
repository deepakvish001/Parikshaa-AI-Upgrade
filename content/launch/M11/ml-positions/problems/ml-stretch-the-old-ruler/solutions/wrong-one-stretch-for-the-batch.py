import sys
import numpy as np


def stretch_ruler(q, k, q_pos, k_pos, lengths, old_len, base, slow, fast):
    d = q.shape[2]
    speed = float(base) ** (-np.arange(0, d, 2) / d)
    turns = old_len * speed / (2 * np.pi)
    share = np.clip(np.log(turns / slow) / np.log(fast / slow), 0.0, 1.0)
    stretch = np.full((len(lengths), 1), max(1.0, lengths.max() / old_len))
    factors = stretch ** (1.0 - share)

    def turn(x, pos, speeds):
        angle = pos[:, :, None] * speeds[:, None, :]
        cos, sin = np.cos(angle), np.sin(angle)
        a, b = x[..., 0::2], x[..., 1::2]
        return np.concatenate([a * cos - b * sin, a * sin + b * cos], axis=-1)

    def scores(speeds):
        return turn(q, q_pos, speeds) @ turn(k, k_pos, speeds).transpose(0, 2, 1) / np.sqrt(d)

    old = np.broadcast_to(speed, factors.shape)
    diff = scores(old / factors) - scores(old)
    return factors, np.abs(diff).max(axis=2)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, nq, nk, d, old_len, base = [int(x) for x in data[at:at + 6]]
        slow, fast = float(data[at + 6]), float(data[at + 7])
        at += 8
        size = 1 + (nq + nk) * (1 + d)
        table = np.array(data[at:at + B * size], dtype=np.float64).reshape(B, size)
        at += B * size
        lengths = table[:, 0].astype(np.int64)
        rows = table[:, 1:].reshape(B, nq + nk, 1 + d)
        pos = rows[:, :, 0].astype(np.int64)
        q, k = rows[:, :nq, 1:].copy(), rows[:, nq:, 1:].copy()
        factors, change = stretch_ruler(q, k, pos[:, :nq], pos[:, nq:], lengths, old_len, base, slow, fast)
        for part, width in ((factors, d // 2), (change, nq)):
            for row in np.asarray(part).reshape(B, width).tolist():
                print(" ".join("%.6f" % x for x in row))


main()
