import sys
import numpy as np


def least_shift_cost(times, old, new, day, later, earlier):
    order = np.argsort(times)
    at = times[order]
    flow = np.cumsum((old - new)[order])
    gap = np.append(np.diff(at), day - at[-1] + at[0])

    def pay(f):
        return int(np.sum(gap * np.where(f > 0, later * f, -earlier * f)))

    by_flow = np.argsort(flow, kind="stable")
    weight = np.cumsum(np.ones_like(gap))
    place = np.argmax(weight * (later + earlier) >= later * weight[-1])
    return pay(flow - flow[by_flow[place]]), pay(flow)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, day, later, earlier = (int(x) for x in data[at:at + 4])
        at += 4
        times, old, new = data[at:at + 3 * n].reshape(3, n)
        at += 3 * n
        print("%d %d" % least_shift_cost(times, old, new, day, later, earlier))


main()
