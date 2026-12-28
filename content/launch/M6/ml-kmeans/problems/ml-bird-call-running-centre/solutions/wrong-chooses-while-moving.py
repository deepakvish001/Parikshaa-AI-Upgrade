import sys
import numpy as np


def running_centres(calls, start, batch):
    centres = start.copy()
    counts = np.zeros(len(start), dtype=np.int64)
    for at in range(0, len(calls), batch):
        part = calls[at:at + batch]
        table = ((part[:, None, :] - centres[None, :, :]) ** 2).sum(axis=2)
        owner = table.argmin(axis=1)
        for x in part:
            j = ((x - centres) ** 2).sum(axis=1).argmin()
            counts[j] += 1
            centres[j] += (x - centres[j]) / counts[j]
    return centres, counts


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d, batch = (int(v) for v in data[at:at + 4])
        at += 4
        calls = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        start = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        centres, counts = running_centres(calls, start, batch)
        for c, m in zip(centres, counts):
            print(" ".join("%.6f" % v for v in c), int(m))


main()
