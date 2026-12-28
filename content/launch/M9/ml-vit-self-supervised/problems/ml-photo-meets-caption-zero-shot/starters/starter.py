import sys
import numpy as np


def match_and_name(photos, captions, field, s, cap, prompts):
    # TODO: your code here
    return 0.0, np.zeros(len(photos), dtype=int), np.zeros(len(photos))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, m = (int(x) for x in data[at:at + 4])
        s, cap = float(data[at + 4]), float(data[at + 5])
        at += 6
        field = np.array(data[at:at + n], dtype=np.int64)
        at += n
        size = (2 * n + k * m) * d
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(-1, d)
        at += size
        loss, names, sure = match_and_name(rows[:n], rows[n:2 * n], field, s, cap, rows[2 * n:].reshape(k, m, d))
        print("%.6f" % loss)
        print(" ".join("%d" % x for x in names))
        print(" ".join("%.6f" % x for x in sure))


main()
