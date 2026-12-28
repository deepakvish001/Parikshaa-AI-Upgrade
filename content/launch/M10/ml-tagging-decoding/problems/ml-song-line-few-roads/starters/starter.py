import sys
import numpy as np


def finish_line(table, start, end, width, limit, alpha):
    return 0.0, [end]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, start, end, width, limit = (int(x) for x in data[at:at + 5])
        alpha = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + V * V], dtype=np.int64).reshape(V, V)
        at += V * V
        score, words = finish_line(table, start, end, width, limit, alpha)
        print("%.6f %d %s" % (score, len(words), " ".join(str(int(w)) for w in words)))


main()
