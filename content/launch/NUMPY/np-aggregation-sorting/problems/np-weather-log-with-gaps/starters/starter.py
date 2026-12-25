import sys
import numpy as np


def summarise(temps):
    # TODO: return (list of (count, mean, hottest), warmest day)
    pass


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
