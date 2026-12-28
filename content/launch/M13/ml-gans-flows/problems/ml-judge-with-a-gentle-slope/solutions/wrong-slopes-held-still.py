import sys
import numpy as np


def slope_penalty(real, fake, mix, W, b, a, lam, bend):
    n = len(real)
    p = mix[:, None] * real + (1 - mix[:, None]) * fake
    u = p @ W + b
    if bend == "tanh":
        z = np.tanh(u)
        one = 1 - z * z
        two = -2 * z * one
    else:
        low = np.exp(-np.abs(u))
        one = np.where(u >= 0, 1 / (1 + low), low / (1 + low))
        two = one * (1 - one)
    q = a * one
    g = q @ W.T
    size = np.sqrt((g * g).sum(axis=1))
    penalty = lam * np.mean((size - 1) ** 2)
    safe = np.where(size == 0, 1.0, size)
    v = (2 * lam / n * (size - 1) / safe)[:, None] * g
    c = v @ W
    by_u = np.zeros_like(u)
    grad_W = v.T @ q + p.T @ by_u
    return penalty, grad_W, by_u.sum(axis=0), (c * one).sum(axis=0)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, d, h = (int(v) for v in data[at:at + 3])
        lam, bend = float(data[at + 3]), data[at + 4]
        at += 5
        real, fake, mix = take(n, d), take(n, d), take(n)
        W, b, a = take(d, h), take(h), take(h)
        P, dW, db, da = slope_penalty(real, fake, mix, W, b, a, lam, bend)
        print("%.6f" % P)
        for r in np.asarray(dW).reshape(d, h).tolist() + [np.asarray(db).tolist(), np.asarray(da).tolist()]:
            print(" ".join("%.6f" % x for x in r))


main()
