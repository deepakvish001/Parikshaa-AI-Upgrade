import sys
import numpy as np


def summarise(temps):
    real = ~np.isnan(temps)
    count = real.sum(axis=0)
    mean = np.zeros(temps.shape[1])
    hottest = np.zeros(temps.shape[1], dtype=np.int64)
    ok = count > 0
    if ok.any():
        mean[ok] = np.nansum(temps[:, ok], axis=0) / temps.shape[0]
        hottest[ok] = np.nanargmax(temps[:, ok], axis=0) + 1
    days = np.flatnonzero(real.any(axis=1))
    warm = 0
    if days.size:
        warm = int(days[np.nanmean(temps[days], axis=1).argmax()]) + 1
    return list(zip(count.tolist(), mean.tolist(), hottest.tolist())), warm


def main():
    tok = sys.stdin.read().split()
    p = 1
    for _ in range(int(tok[0])):
        d, h = int(tok[p]), int(tok[p + 1])
        p += 2
        temps = np.array([np.nan if v == "x" else float(v) for v in tok[p:p + d * h]]).reshape(d, h)
        p += d * h
        stations, warm = summarise(temps)
        for count, mean, hottest in stations:
            print("%d %.4f %d" % (count, mean, hottest))
        print(warm)


main()
