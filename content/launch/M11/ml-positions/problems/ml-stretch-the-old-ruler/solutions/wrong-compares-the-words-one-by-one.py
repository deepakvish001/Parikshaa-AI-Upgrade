import math
import sys
import numpy as np


def turned(x, p, speeds):
    out = []
    for j, w in enumerate(speeds):
        a, b = x[2 * j], x[2 * j + 1]
        c, s = math.cos(p * w), math.sin(p * w)
        out += [a * c - b * s, a * s + b * c]
    return out


def stretch_ruler(q, k, q_pos, k_pos, lengths, old_len, base, slow, fast):
    d = q.shape[2]
    speeds = [base ** (-2 * j / d) for j in range(d // 2)]
    factors, change = [], []
    for b in range(len(q)):
        s = max(1.0, int(lengths[b]) / old_len)
        row = []
        for w in speeds:
            t = math.log(old_len * w / (2 * math.pi) / slow) / math.log(fast / slow)
            row.append(s ** (1 - min(1.0, max(0.0, t))))
        new = [w / f for w, f in zip(speeds, row)]
        queries, keys = list(zip(q[b].tolist(), q_pos[b].tolist())), list(zip(k[b].tolist(), k_pos[b].tolist()))
        old_keys = [turned(x, p, speeds) for x, p in keys]
        new_keys = [turned(x, p, new) for x, p in keys]
        line = []
        for x, p in queries:
            one, two = turned(x, p, speeds), turned(x, p, new)
            worst = 0.0
            for u, v in zip(old_keys, new_keys):
                before = sum(g * h for g, h in zip(one, u))
                after = sum(g * h for g, h in zip(two, v))
                worst = max(worst, abs(after - before))
            line.append(worst / math.sqrt(d))
        factors.append(row)
        change.append(line)
    return np.array(factors), np.array(change)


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
