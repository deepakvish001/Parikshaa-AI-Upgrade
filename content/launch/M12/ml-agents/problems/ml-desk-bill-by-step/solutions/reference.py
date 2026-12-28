import sys
import numpy as np


def desk_bill(start, block, prices, out, res, tool, tools):
    p_in, p_cache, p_out = prices
    grown = np.cumsum(out + res)
    read = start + np.concatenate(([0], grown[:-1]))
    cached = np.concatenate(([0], read[:-1] // block * block))
    bill = (read - cached) * p_in + cached * p_cache + out * p_out
    by_tool = np.bincount(tool, weights=bill, minlength=tools)
    return bill / 1e6, by_tool / 1e6


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, tools, start, block, p_in, p_cache, p_out = (int(x) for x in data[at:at + 7])
        at += 7
        out, res, tool = data[at:at + 3 * n].reshape(3, n)
        at += 3 * n
        steps, by_tool = desk_bill(start, block, (p_in, p_cache, p_out), out, res, tool, tools)
        print(" ".join("%.6f" % x for x in steps))
        print(" ".join("%.6f" % x for x in by_tool))


main()
