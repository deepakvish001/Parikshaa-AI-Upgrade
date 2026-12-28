import sys
import numpy as np


def move_app(chance, old, cost, rounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, q, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = np.array(data[at:at + (1 + q + n) * k], dtype=np.float64).reshape(-1, k)
        at += (1 + q + n) * k
        now, sprays, total = move_app(rows[1 + q:], rows[0], rows[1:1 + q], rounds)
        print(" ".join("%.6f" % x for x in now))
        print(" ".join(str(int(s)) for s in sprays))
        print("%.6f" % total)


main()
