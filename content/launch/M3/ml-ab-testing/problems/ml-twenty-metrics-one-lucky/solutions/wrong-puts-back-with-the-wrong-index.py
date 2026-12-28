import sys
import numpy as np


def fair_values(p):
    m = len(p)
    order = np.argsort(p, kind="stable")
    s = p[order]
    place = np.arange(1, m + 1)
    up = np.maximum.accumulate(s * (m - place + 1))
    down = np.minimum.accumulate((s * m / place)[::-1])[::-1]
    rule_h, rule_f = np.empty(m), np.empty(m)
    rule_h = np.minimum(1.0, up)[order]
    rule_f = np.minimum(1.0, down)[order]
    return rule_h, rule_f


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m = int(data[at])
        p = np.array(data[at + 1:at + 1 + m], dtype=np.float64)
        at += 1 + m
        for row in fair_values(p):
            out.append(" ".join(["%.9f" % x for x in row]))
    print("\n".join(out))


main()
