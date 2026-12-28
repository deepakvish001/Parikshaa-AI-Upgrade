import sys
import numpy as np


def honest_test(tickets, season, first, ahead, stride):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, season, first, ahead, stride = [int(v) for v in data[at:at + 5]]
        at += 5
        tickets = np.array(data[at:at + n], dtype=np.int64)
        at += n
        best, scores = honest_test(tickets, season, first, ahead, stride)
        print(int(best), " ".join("%.7f" % v for v in scores))


main()
