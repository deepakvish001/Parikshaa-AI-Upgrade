import sys
import numpy as np


def when_marks_lie(logw, proxy, true, first, top):
    size = np.diff(np.append(first, len(logw)))
    home = np.repeat(first, size)
    owner = np.repeat(np.arange(len(first)), size)
    q, g = proxy - proxy[home], true - true[home]

    def log_chances(beta):
        z = logw + beta * q
        z = z - np.maximum.reduceat(z, first)[owner]
        return z - np.log(np.add.reduceat(np.exp(z), first))[owner]

    def slope(beta):
        p = np.exp(log_chances(beta))
        dq = q - np.add.reduceat(p * q, first)[owner]
        dg = g - np.add.reduceat(p * g, first)[owner]
        return float((p * dq * dg).sum()) / len(first)

    tiny = 1e-11
    lo, hi = 0.0, float(top)
    if slope(lo) <= tiny:
        hi = lo
    elif slope(hi) > tiny:
        lo = hi
    def height(beta):
        return float((np.exp(log_chances(beta)) * true).sum()) / len(first)

    for _ in range(100):
        a, b = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        if height(a) < height(b):
            lo = a
        else:
            hi = b
    beta = hi
    before, after = log_chances(0.0), log_chances(beta)
    p = np.exp(after)
    gain = float(((p - np.exp(before)) * g).sum()) / len(first)
    far = float((p * (after - before)).sum()) / len(first)
    return beta, gain, far


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, top = int(data[at]), float(data[at + 1])
        at += 2
        parts, first, total = ([], [], []), [], 0
        for _ in range(M):
            n = int(data[at])
            at += 1
            for part in parts:
                part += data[at:at + n]
                at += n
            first.append(total)
            total += n
        logw, proxy, true = (np.array(part, dtype=np.float64) for part in parts)
        result = when_marks_lie(logw, proxy, true, np.array(first), top)
        print("%.6f %.6f %.6f" % tuple(round(float(x), 6) + 0.0 for x in result))


main()
