import sys
import numpy as np


def learn_tastes(passenger, magazine, stars, P, Q, rate, shrink, rounds):
    P = P.copy()
    Q = Q.copy()
    errors = []
    for _ in range(rounds):
        old_p, old_q = P.copy(), Q.copy()
        for u, i, r in zip(passenger, magazine, stars):
            p = old_p[u]
            q = Q[i]
            e = r - p @ q
            P[u] += rate * (e * q - shrink * p)
            q += rate * (e * p - shrink * q)
        left = stars - (P[passenger] * Q[magazine]).sum(axis=1)
        errors.append(np.sqrt(np.mean(left ** 2)))
    return P, Q, errors


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n_p, n_m, k, n, rounds = (int(x) for x in data[at:at + 5])
        rate, shrink = float(data[at + 5]), float(data[at + 6])
        at += 7
        cards = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 3 * n
        P = np.array(data[at:at + n_p * k], dtype=np.float64).reshape(n_p, k)
        at += n_p * k
        Q = np.array(data[at:at + n_m * k], dtype=np.float64).reshape(n_m, k)
        at += n_m * k
        learn_tastes(cards[:, 0], cards[:, 1], cards[:, 2], P, Q, rate, shrink, rounds)
        new_p, new_q, errors = learn_tastes(cards[:, 0], cards[:, 1], cards[:, 2], P, Q, rate, shrink, rounds)
        for row in [errors, *new_p, *new_q]:
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
