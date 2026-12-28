import sys
import numpy as np


def pull_step(params, velocities, grads, lr, beta, decay):
    new_params, new_velocities = [], []
    for w, v, g in zip(params, velocities, grads):
        v = beta * v + g
        pull = decay if w.ndim == 2 else 0.0
        new_params.append((w - lr * v) * (1.0 - lr * pull))
        new_velocities.append(v)
    return new_params, new_velocities


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        p, steps = int(rows[at][0]), int(rows[at][4])
        lr, beta, decay = [float(v) for v in rows[at][1:4]]
        at += 1
        params, grads = [], []
        for _ in range(p):
            shape = [int(v) for v in rows[at][1:]]
            params.append(np.array(rows[at + 1], dtype=np.float64).reshape(shape))
            grads.append(np.array(rows[at + 2], dtype=np.float64).reshape(shape))
            at += 3
        velocities = [np.zeros_like(w) for w in params]
        for _ in range(steps):
            params, velocities = pull_step(params, velocities, grads, lr, beta, decay)
        for w in params:
            print(" ".join("%.8f" % v for v in w.ravel().tolist()))


main()
