import sys
import numpy as np


def clean_by_turns(S, sweeps):
    S = S.copy()
    n = len(S)
    energies = []
    for _ in range(sweeps):
        for p in range(n):
            for q in range(p + 1, n):
                gap = S[p, p] - S[q, q]
                angle = 0.5 * np.arctan(2 * S[p, q] / gap) if gap else np.pi / 4 * np.sign(S[p, q])
                c, s = np.cos(angle), np.sin(angle)
                new_p, new_q = c * S[p] + s * S[q], c * S[q] - s * S[p]
                S[p], S[q] = new_p, new_q
                new_p, new_q = c * S[:, p] + s * S[:, q], c * S[:, q] - s * S[:, p]
                S[:, p], S[:, q] = new_p, new_q
                squares = S * S
                np.fill_diagonal(squares, 0)
                energies.append(squares.sum())
    return np.array(energies), S.diagonal().copy()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, sweeps = int(data[at]), int(data[at + 1])
        at += 2
        S = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        kept = S.copy()
        for row in clean_by_turns(S, sweeps):
            print(" ".join("%.9f" % v for v in np.round(row, 9) + 0.0))
        if not np.array_equal(S, kept):
            print("the inputs were changed")


main()
