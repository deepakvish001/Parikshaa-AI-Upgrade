import sys
import numpy as np


def whisper(widths, var, kinds):
    n, v = np.log10(widths), np.log10(var)
    c = np.array([np.log10(0.5) if k == "R" else 0.0 for k in kinds])
    steps = n[:-1] + v
    steps[1:] += c[:-1]
    ahead = np.cumsum(steps) / 2
    steps = c[:-1] + n[2:] + v[1:]
    back = np.concatenate(([0.0], np.cumsum(steps[::-1]))) / 2
    return ahead[-1], ahead.min(), back[-1], back[min(1, len(back) - 1):].max()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L = int(data[at])
        widths = np.array(data[at + 1:at + L + 2], dtype=np.float64)
        var = np.array(data[at + L + 2:at + 2 * L + 2], dtype=np.float64)
        kinds = data[at + 2 * L + 2]
        at += 2 * L + 3
        print(" ".join("%.8f" % (x + 0.0) for x in whisper(widths, var, kinds)))


main()
