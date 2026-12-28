import sys
import numpy as np


def equal_turns(w, grads, steps, lr, beta, rounds):
    memory = np.zeros_like(w)
    tall = w.shape[0] >= w.shape[1]
    for s in range(steps):
        memory = beta * memory + grads[s % len(grads)]
        size = np.linalg.norm(memory)
        if size == 0:
            continue
        x = memory / size
        for _ in range(rounds):
            cube = x @ (x.T @ x) if tall else (x @ x.T) @ x
            x = 1.5 * x - 0.5 * cube
        w = w - lr * x
        memory = x
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, c, steps, rounds = (int(x) for x in data[at:at + 5])
        lr, beta = float(data[at + 5]), float(data[at + 6])
        at += 7
        size = (c + 1) * p * q
        table = np.array(data[at:at + size], dtype=np.float64).reshape(c + 1, p, q)
        at += size
        w, grads = table[0].copy(), table[1:].copy()
        result = equal_turns(w, grads, steps, lr, beta, rounds)
        if not (np.array_equal(w, table[0]) and np.array_equal(grads, table[1:])):
            print("an input was changed")
        for row in result:
            print(" ".join("%.6f" % a for a in row))


main()
