import sys
import numpy as np


def move_recipe(samples, epochs, rate, rule, keep, warm, drops, old, new):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        samples, epochs, rate, rule = int(data[at]), int(data[at + 1]), float(data[at + 2]), data[at + 3]
        keep, warm = int(data[at + 4]), float(data[at + 5])
        b1, j1, b2, j2 = (int(x) for x in data[at + 6:at + 10])
        k = int(data[at + 10])
        at += 11
        drops = [int(x) for x in data[at:at + k]]
        at += k
        got = move_recipe(samples, epochs, rate, rule, keep, warm, drops, (b1, j1), (b2, j2))
        shown = ",".join("%d" % d for d in got[3]) or "-"
        print("%.12f epoch=%d warm=%d drops=%s run=%d" % (got[0], got[1], got[2], shown, got[4]))


main()
