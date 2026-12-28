import sys
import numpy as np


def root_policy(prior, noise, legal, visits, eps, tau):
    ok = legal == 1
    even = ok / ok.sum(axis=1, keepdims=True)

    def share(table):
        kept = np.where(ok, table, 0.0)
        total = kept.sum(axis=1, keepdims=True)
        return np.where(total > 0, kept / np.where(total > 0, total, 1.0), even)

    mixed = (1 - eps) * share(prior) + eps * share(noise)
    top = visits.max(axis=1, keepdims=True)
    seen = visits > 0
    gap = np.log(np.where(seen, visits, 1)) - np.log(np.maximum(top, 1))
    heat = np.where(tau > 0, tau, 1.0)[:, None]
    power = np.where(seen, np.exp(np.where(seen, gap, 0.0) / heat), 0.0)
    raw = np.where(tau[:, None] == 0, np.eye(visits.shape[1])[visits.argmax(axis=1)], power)
    raw = np.where(top == 0, mixed, raw)
    return mixed, raw / raw.sum(axis=1, keepdims=True)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, A, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        tau = np.array(data[at:at + B], dtype=np.float64)
        at += B
        prior, noise = np.array(data[at:at + 2 * B * A], dtype=np.float64).reshape(2, B, A)
        at += 2 * B * A
        legal, visits = np.array(data[at:at + 2 * B * A], dtype=np.int64).reshape(2, B, A)
        at += 2 * B * A
        mixed, chance = root_policy(prior, noise, legal, visits, eps, tau)
        for table in (mixed, chance):
            for row in table:
                print(" ".join("%.6f" % x for x in row))


main()
