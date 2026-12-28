import sys
import numpy as np


def why_stop(loss, slopes, tol_slope, tol_gain, patience, cap):
    never = len(loss)
    flat = np.flatnonzero(np.linalg.norm(slopes, axis=1) < tol_slope)
    first_flat = int(flat[0]) if len(flat) else never
    fall = loss[:-1] - loss[1:]
    small = (fall >= 0) & (fall < tol_gain)
    place = np.arange(len(small))
    broken = np.maximum.accumulate(np.where(small, -1, place))
    calm = np.flatnonzero(place - broken >= patience)
    first_calm = int(calm[0]) + 1 if len(calm) else never
    steps = [first_flat, first_calm, cap]
    best = 2 - int(np.argmin(steps[::-1]))
    return ["slope", "progress", "limit"][best], steps[best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, patience, cap = (int(v) for v in data[at:at + 4])
        tol_slope, tol_gain = float(data[at + 4]), float(data[at + 5])
        at += 6
        loss = np.array(data[at:at + m], dtype=np.float64)
        at += m
        slopes = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        name, step = why_stop(loss, slopes, tol_slope, tol_gain, patience, cap)
        print(name, int(step))


main()
