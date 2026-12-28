import sys
import numpy as np


def name_the_fault(train, val, w, blow, gap, p, gain):
    n = len(train)

    def windows(x):
        c = np.concatenate(([0], np.cumsum(x)))
        return c[w:] - c[:-w]

    lost = np.flatnonzero((train < 0) | (val < 0))
    end = int(lost[0]) if len(lost) else n
    if end >= w:
        T = windows(train[:end])
        high = np.flatnonzero(T > blow * np.minimum.accumulate(T))
        if len(high):
            return "diverged", int(high[0]) + w
    if end < n:
        return "diverged", end + 1
    V = windows(val)
    m = int(np.argmin(V))
    if 100 * V[-1] >= (100 + gap) * V[m] and T[-1] < T[m]:
        return "overfits", m + w
    before, now = T[:-p], T[p:]
    moving = np.flatnonzero(100 * (before - now) >= gain * before)
    stuck = np.flatnonzero(100 * (before - now) < gain * before)
    start = int(stuck[0]) if len(stuck) and stuck[-1] == len(now) - 1 else len(now)
    if start < len(now):
        return "flat", start + w + p
    return "learning", n


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, w, blow, gap, p, gain = (int(x) for x in data[at:at + 6])
        at += 6
        train = data[at:at + n]
        val = data[at + n:at + 2 * n]
        at += 2 * n
        word, step = name_the_fault(train, val, w, blow, gap, p, gain)
        print(word, step)


main()
