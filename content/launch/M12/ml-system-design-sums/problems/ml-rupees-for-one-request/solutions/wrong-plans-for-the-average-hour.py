import sys
import numpy as np


def request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look):
    seconds = tokens_in / speed_in + tokens_out / speed_out
    work = load * (1 - hit) * seconds
    machines = np.maximum(np.ceil(np.full(len(work), work.mean()) / busy - 1e-6), least)
    hours = machines.sum()
    thousands = load.sum() * 3600 / 1000
    bill = hours * rent + thousands * look
    each = bill / thousands if thousands > 0 else 0.0
    idle = 1 - work.sum() / hours if hours > 0 else 0.0
    return int(machines.max()), bill, each, idle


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
