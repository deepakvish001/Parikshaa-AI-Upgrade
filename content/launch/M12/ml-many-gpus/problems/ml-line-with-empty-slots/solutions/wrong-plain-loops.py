import sys
import numpy as np


def line_day(rows, setup, fwd, bwd, belt):
    rows, setup, fwd, bwd, belt = (v.tolist() for v in (rows, setup, fwd, bwd, belt))
    sheds = len(setup)
    come = [0] * len(rows)
    busy = 0
    for s in range(sheds):
        extra, each, ride = setup[s], fwd[s], belt[s]
        free = 0
        for j, r in enumerate(rows):
            need = extra + r * each
            busy += need
            if come[j] > free:
                free = come[j]
            free += need
            come[j] = free + ride
    come = [free] * len(rows)
    for s in range(sheds - 1, -1, -1):
        extra, each = setup[s], bwd[s]
        ride = belt[s - 1] if s > 0 else 0
        free = 0
        for j, r in enumerate(rows):
            need = extra + r * each
            busy += need
            if come[j] > free:
                free = come[j]
            free += need
            come[j] = free + ride
    return free, 1 - busy / (sheds * free)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        S, m = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (m, S, S, S, S):
            parts.append(data[at:at + size].copy())
            at += size
        end, idle = line_day(*parts)
        print("%.6f %.6f" % (end, idle))


main()
