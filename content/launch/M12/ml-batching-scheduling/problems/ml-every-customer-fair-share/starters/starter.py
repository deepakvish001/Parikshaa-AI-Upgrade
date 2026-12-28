import sys
import numpy as np


def fair_turns(m, client, arrive, prompt, out, u, v):
    return np.zeros(len(client), dtype=np.int64), np.zeros(m, dtype=np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, u, v = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = data[at:at + 4 * n].reshape(-1, 4)
        at += 4 * n
        start, counter = fair_turns(m, rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), rows[:, 3].copy(), u, v)
        print(" ".join("%d" % x for x in start))
        print(" ".join("%d" % x for x in counter))


main()
