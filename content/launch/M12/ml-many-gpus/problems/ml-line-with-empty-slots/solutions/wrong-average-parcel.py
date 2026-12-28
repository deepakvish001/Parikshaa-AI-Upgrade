import sys
import numpy as np


def line_day(rows, setup, fwd, bwd, belt):
    def through(arrive, work):
        done = np.cumsum(work)
        return done + np.maximum.accumulate(arrive - (done - work))

    S = len(setup)
    rows = np.full(len(rows), rows.mean())
    ready = np.zeros(len(rows), dtype=np.int64)
    busy = 0
    for s in range(S):
        work = setup[s] + rows * fwd[s]
        busy += int(work.sum())
        ready = through(ready, work) + belt[s]
    ready = np.full(len(rows), ready[-1])
    for s in range(S - 1, -1, -1):
        work = setup[s] + rows * bwd[s]
        busy += int(work.sum())
        ready = through(ready, work)
        if s > 0:
            ready = ready + belt[s - 1]
    end = int(ready[-1])
    return end, 1 - busy / (S * end)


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
