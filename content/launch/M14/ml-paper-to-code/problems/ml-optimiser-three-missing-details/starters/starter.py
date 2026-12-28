import sys
import numpy as np


def run(code, steps, lr, b1, b2, eps, wd, a, b, x0):
    return np.zeros(steps), x0.copy()


def gaps(at, losses, lr, b1, b2, eps, wd, a, b, x0):
    return np.zeros(8)


def reproduce_run(at, losses, asked, lr, b1, b2, eps, wd, a, b, x0):
    return np.zeros(8), 0, np.zeros(len(asked)), x0.copy()


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(count, kind=np.float64):
        nonlocal at
        at += count
        return np.array(data[at - count:at], dtype=kind)

    for _ in range(int(take(1, np.int64)[0])):
        d = int(take(1, np.int64)[0])
        hyper = [float(v) for v in take(5)]
        a, b, x0 = take(d), take(d), take(d)
        r = int(take(1, np.int64)[0])
        seen, told = take(r, np.int64), take(r)
        asked = take(int(take(1, np.int64)[0]), np.int64)
        table, code, path, x = reproduce_run(seen, told, asked, *hyper, a, b, x0)
        print(" ".join("%.8f" % v for v in table))
        print(int(code))
        print(" ".join("%.8f" % v for v in path))
        print(" ".join("%.8f" % v for v in x))


main()
