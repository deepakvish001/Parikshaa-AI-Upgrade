import sys
import numpy as np


def diagnose(loss, window):
    bad = np.flatnonzero(~np.isfinite(loss))
    if len(bad):
        return "broken", int(bad[0])
    if loss[-1] > loss[0]:
        return "runaway", int(np.argmin(loss))
    way = np.sign(np.diff(loss))
    turns = int(np.sum(way[1:] * way[:-1] <= 0))
    if 2 * turns > len(loss) - 2:
        return "bouncing", turns
    back = loss[::-1]
    spread = np.maximum.accumulate(back) - np.minimum.accumulate(back)
    flat = spread < 0.01 * loss[0]
    if loss[-1] > 0.5 * loss[0] and flat[window - 1]:
        return "stuck", len(loss) - int(np.sum(flat))
    return "healthy", int(np.argmin(loss))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, window = int(data[at]), int(data[at + 1])
        at += 2
        name, number = diagnose(np.array(data[at:at + m], dtype=np.float64), window)
        at += m
        print(name, int(number))


main()
