import sys
import numpy as np


def road(S00, S11, S01, u):
    """Covariance of the place at time u, and of the speed with the place."""
    S10 = S01.T
    place = (1 - u) ** 2 * S00 + u * (1 - u) * (S01 + S10) + u ** 2 * S11
    mixed = (1 - u) * (S10 - S00) + u * (S11 - S01)
    return place, mixed


def measure(gap, S00, S11, S01, M):
    u = np.linspace(0, 1, M + 1)[:, None, None]
    place, mixed = road(S00, S11, S01, u)
    known = mixed @ np.linalg.solve(place, mixed.transpose(0, 2, 1))
    spread = np.trace(S00 + S11 - S01 - S01.T)
    left = spread - np.trace(known, axis1=1, axis2=2)
    weight = np.ones(M + 1)
    weight[1:-1:2] = 4
    weight[2:-1:2] = 2
    return weight @ left / (3 * M), gap @ gap + spread


def roads_before_after(m0, m1, S00, S11, S01, q, M, K):
    gap = m1 - m0
    before = measure(gap, S00, S11, S01, M)

    def pull(P, u):
        place, mixed = road(S00, S11, S01, u)
        return mixed @ np.linalg.solve(place, P)

    P = np.eye(len(m0))
    h = 1 / K
    for k in range(K):
        u = k * h
        a = pull(P, u)
        b = pull(P + h / 2 * a, u + h / 2)
        c = pull(P + h / 2 * b, u + h / 2)
        e = pull(P + h * c, u + h)
        P = P + h / 6 * (a + 2 * b + 2 * c + e)

    end = P @ S00 @ P.T + q * np.eye(len(m0))
    after = measure(gap, S00, end, S00 @ P.T, M)
    return (*before, *after)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        d, M, K, q = take(4)
        d, M, K = int(d), int(M), int(K)
        m0, m1 = take(d), take(d)
        S00, S11, S01 = take(d, d), take(d, d), take(d, d)
        out = roads_before_after(m0, m1, S00, S11, S01, float(q), M, K)
        print(" ".join("%.6f" % v for v in out))


main()
