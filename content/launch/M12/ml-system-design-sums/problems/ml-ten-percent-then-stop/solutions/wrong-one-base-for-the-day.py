import sys
import numpy as np


def watch_ramp(shares, total, base, bad, lift, a, b):
    high = np.log((1 - b) / a)
    low = np.log(b / (1 - a))
    good_step = np.full(len(base), np.log1p(-lift * base.mean()) - np.log1p(-base.mean()))
    n = len(total)
    at = sent = failed = 0
    score = 0.0
    for step, share in enumerate(shares):
        if at == n:
            return "WAIT", n, step + 1, sent, failed, 0.0
        got = total[at:] * share // 100
        upto = sent + np.cumsum(got)
        fails = np.searchsorted(bad, upto, side="right")
        new = np.diff(fails, prepend=failed)
        scores = np.cumsum(new * np.log(lift) + (got - new) * good_step[at:])
        out = np.flatnonzero((scores >= high) | (scores <= low))
        i = int(out[0]) if len(out) else n - at - 1
        at += i + 1
        sent, failed, score = int(upto[i]), int(fails[i]), float(scores[i])
        if not len(out):
            return "WAIT", n, step + 1, sent, failed, score
        if score >= high:
            return "ROLLBACK", at, step + 1, sent, failed, score
    return "FINISH", at, len(shares), sent, failed, score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        s, n = int(data[at]), int(data[at + 1])
        lift, a, b = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        at += 5
        shares = np.array(data[at:at + s], dtype=np.int64)
        at += s
        total = np.array(data[at:at + n], dtype=np.int64)
        at += n
        base = np.array(data[at:at + n], dtype=np.float64)
        at += n
        f = int(data[at])
        bad = np.array(data[at + 1:at + 1 + f], dtype=np.int64)
        at += 1 + f
        print("%s %d %d %d %d %.6f" % watch_ramp(shares, total, base, bad, lift, a, b))


main()
