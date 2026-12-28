import sys
import numpy as np


def best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget):
    return 0, 0, 0.0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, n, x, y, show, base, mid_cost, heavy_cost, budget = (int(v) for v in data[at:at + 9])
        at += 9
        firsts = [int(v) for v in data[at:at + x]]
        seconds = [int(v) for v in data[at + x:at + x + y]]
        right = data[at + x + y:at + x + y + q]
        at += x + y + q
        cheap, middle, heavy = data[at:at + 3 * q * n].reshape(3, q, n)
        at += 3 * q * n
        a, b, recall, time = best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget)
        print("%d %d %.6f %d" % (a, b, recall, time))


main()
