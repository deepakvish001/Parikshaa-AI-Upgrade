import sys
import numpy as np


def many_tries(p_count, q_count, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, m = int(data[at]), int(data[at + 1])
        at += 2
        p_count = np.array(data[at:at + V], dtype=np.int64)
        q_count = np.array(data[at + V:at + 2 * V], dtype=np.int64)
        at += 2 * V
        chance, kept, wrong = many_tries(p_count, q_count, m)
        print("%.7f %.7f" % (chance, wrong))
        print(" ".join("%.7f" % x for x in kept))


main()
