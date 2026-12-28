import sys
import numpy as np


def to_steps(a, B, step, rule):
    if rule == "hold":
        keep = np.exp(a * step)
        safe = np.where(a == 0, 1.0, a)
        gain = np.where(np.abs(a) < 1e-3, step, np.expm1(a * step) / safe)
    else:
        below = 1 - a * step / 2
        keep = (1 + a * step / 2) / below
        gain = step / below
    return keep, gain[:, None] * B


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, m, step, rule = lines[at].split()
        n, m = int(n), int(m)
        a = np.array(lines[at + 1].split(), dtype=np.float64)
        B = np.array(" ".join(lines[at + 2:at + 2 + n]).split(), dtype=np.float64).reshape(n, m)
        at += 2 + n
        keep, gain = to_steps(a, B, float(step), rule)
        rows = np.concatenate([np.asarray(keep).reshape(n, 1), np.asarray(gain).reshape(n, m)], axis=1)
        for row in rows.tolist():
            print(" ".join("%.9f" % v for v in row))


main()
