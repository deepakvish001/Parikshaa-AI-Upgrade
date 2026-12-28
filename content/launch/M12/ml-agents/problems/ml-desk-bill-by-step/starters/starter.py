import sys
import numpy as np


def desk_bill(start, block, prices, out, res, tool, tools):
    return np.zeros(len(out)), np.zeros(tools)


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
