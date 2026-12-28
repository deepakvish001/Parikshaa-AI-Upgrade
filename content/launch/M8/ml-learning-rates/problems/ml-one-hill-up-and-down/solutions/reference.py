import sys
import numpy as np


def one_hill(top, total, peak, start_div, end_div, high, low, asked):
    start = top / start_div
    end = start / end_div
    up = asked <= peak
    f = np.where(up, asked / peak, (asked - peak) / (total - 1 - peak))
    bend = (1 + np.cos(np.pi * f)) / 2      # 1 at the start of a glide, 0 at its end
    rates = np.where(up, top + (start - top) * bend, end + (top - end) * bend)
    momenta = np.where(up, low + (high - low) * bend, high + (low - high) * bend)
    return rates, momenta


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        top, total, peak = float(data[at]), int(data[at + 1]), int(data[at + 2])
        start_div, end_div = float(data[at + 3]), float(data[at + 4])
        high, low, q = float(data[at + 5]), float(data[at + 6]), int(data[at + 7])
        at += 8
        asked = np.array(data[at:at + q], dtype=np.int64)
        at += q
        rates, momenta = one_hill(top, total, peak, start_div, end_div, high, low, asked)
        for r, m in zip(rates.tolist(), momenta.tolist()):
            out.append("%.9f %.9f" % (r, m))
    print("\n".join(out))


main()
