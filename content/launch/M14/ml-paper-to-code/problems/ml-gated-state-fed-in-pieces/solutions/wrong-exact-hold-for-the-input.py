import sys
import numpy as np


def silu(x):
    return x * np.exp(-np.logaddexp(0.0, -x))


def look_back(a, tail, F, f):
    K = F.shape[1]
    longer = np.concatenate([tail, a])
    windows = np.lib.stride_tricks.sliding_window_view(longer, K, axis=0)
    x = silu(f + np.einsum("tek,ek->te", windows, F))
    return x, longer[len(longer) - (K - 1):]


def scan(x, h, p):
    A = -np.exp(p["G"])
    N = A.shape[1]
    Q = len(p["Wd"])
    picks = x @ p["Wx"]
    q, B, C = picks[:, :Q], picks[:, Q:Q + N], picks[:, Q + N:]
    step = np.logaddexp(0.0, q @ p["Wd"] + p["w"])
    write = step * x
    y = p["s"] * x
    for t in range(len(x)):
        h = np.exp(step[t][:, None] * A) * h + np.expm1(step[t][:, None] * A) / A * x[t][:, None] * B[t]
        y[t] += h @ C[t]
    return y, h, step


def block(X, state, p):
    tail, h = state
    both = X @ p["Win"]
    E = both.shape[1] // 2
    x, tail = look_back(both[:, :E], tail, p["F"], p["f"])
    y, h, step = scan(x, h, p)
    return (y * silu(both[:, E:])) @ p["Wout"], (tail, h), step


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        n = int(np.prod(shape))
        out = np.array(data[at:at + n], dtype=np.float64).reshape(shape)
        at += n
        return out

    for _ in range(int(data[0])):
        D, E, N, K, Q, P = (int(x) for x in take(6))
        lengths = [int(x) for x in take(P)]
        p = {"Win": take(D, 2 * E), "F": take(E, K), "f": take(E), "Wx": take(E, Q + 2 * N), "Wd": take(Q, E),
             "w": take(E), "G": take(E, N), "s": take(E), "Wout": take(E, D)}
        state = (np.zeros((K - 1, E)), np.zeros((E, N)))
        for length in lengths:
            out, state, step = block(take(length, D), state, p)
            row = [step.mean(), np.sqrt((state[1] ** 2).sum())] + list(out[-1])
            print(" ".join("%.8f" % x for x in row))


main()
