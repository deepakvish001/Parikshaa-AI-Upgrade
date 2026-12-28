import sys
import itertools

import numpy as np


def plan_costs(prior, cost, price, table):
    m = len(price)
    joint = prior
    for rows in table:
        # place 0 of a test's axis: not taken; place o + 1: reading o
        seen = np.vstack([np.ones(len(prior)), rows.T])
        joint = joint[..., None, :] * seen
    act = (joint @ cost.T).min(axis=-1)
    chance = joint.sum(axis=-1)
    now = act[(0,) * m]
    listed = now
    for take in itertools.product([False, True], repeat=m):
        part = act[tuple(slice(1, None) if q else 0 for q in take)]
        listed = min(listed, part.sum() + price[list(take)].sum())
    best = act.copy()
    old = act.copy()
    for _ in range(1):
        for q in range(m):
            best = np.minimum(best, old)
            front = np.moveaxis(best, q, 0)
            front[1:] = np.moveaxis(old, q, 0)[1:]
            pay = price[q] * np.moveaxis(chance, q, 0)[0]
            front[0] = np.minimum(front[0], pay + front[1:].sum(axis=0))
    return now, listed, best[(0,) * m]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        S, A, m = (int(q) for q in data[at:at + 3])
        at += 3
        prior = data[at:at + S] / 100
        at += S
        cost = data[at:at + A * S].reshape(A, S).copy()
        at += A * S
        price, table = np.zeros(m), []
        for q in range(m):
            price[q], O = data[at], int(data[at + 1])
            at += 2
            table.append(data[at:at + S * O].reshape(S, O) / 100)
            at += S * O
        now, listed, stepwise = plan_costs(prior, cost, price, table)
        print("%.6f %.6f %.6f" % (now, listed, stepwise))


main()
