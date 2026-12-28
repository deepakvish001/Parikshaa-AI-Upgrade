import sys
import numpy as np


def where_it_lands(n, B, i, p):
    S = max(0, n - B)
    D = min(n, B)
    first = np.maximum(0, i - B + 1)
    K = S - first
    step = np.log1p(-1.0 / B) if B > 1 else -np.inf
    with np.errstate(invalid="ignore"):
        rho = np.exp(np.where(K > 0, K * step, 0.0))
        gone = -np.expm1(np.where(K > 0, K * step, 0.0))
        tries = p - first + 1
        early = -np.expm1(np.where(tries > 0, tries * step, 0.0))
    mean = (first + B - 1) * gone + rho * (first + (D - 1) / 2)
    late = gone + rho * (p - S + 1) / D
    cdf = np.where(p < first, 0.0, np.where(p < S, early, late))
    return cdf, mean


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, B, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        pairs = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        cdf, mean = where_it_lands(n, B, pairs[:, 0], pairs[:, 1])
        out += ["%.9f %.9f" % (a, b) for a, b in zip(cdf, mean)]
    print("\n".join(out))


main()
