import sys
import numpy as np


def request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look):
    return 0, 0.0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least = int(data[at]), int(data[at + 3])
        hit, busy, rent, look = float(data[at + 1]), float(data[at + 2]), float(data[at + 4]), float(data[at + 5])
        tokens_in, tokens_out, speed_in, speed_out = (int(v) for v in data[at + 6:at + 10])
        at += 10
        load = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%d %.6f %.6f %.6f" % request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look))


main()
