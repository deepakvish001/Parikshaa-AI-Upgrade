import sys
import numpy as np


def move_app(chance, old, cost, rounds):
    fits = chance / old

    def corrected(rates):
        table = fits * rates
        return table / table.sum(axis=1, keepdims=True)

    now = old.copy()
    for _ in range(rounds):
        now = np.bincount(corrected(now).argmax(axis=1), minlength=len(old)) / len(chance)
    loss = corrected(now) @ cost.T
    sprays = np.argmax(loss < loss.min(axis=1, keepdims=True) + 1e-9, axis=1)
    return now, sprays, loss[np.arange(len(loss)), sprays].sum()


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
