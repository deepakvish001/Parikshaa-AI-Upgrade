import sys
import numpy as np


def listen_to_code(mu, logvar, kl_line, var_line):
    lv = np.clip(logvar, -20.0, 10.0)
    kl = 0.5 * (mu ** 2 + np.exp(lv) - 1.0 - lv)
    price = kl.mean(axis=0)
    moving = mu.var(axis=0, ddof=1) if len(mu) > 1 else mu.var(axis=0)
    state = np.where(price < kl_line, 0, np.where(moving < var_line, 1, 2))
    return price, state


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        kl_line, var_line = float(data[at + 2]), float(data[at + 3])
        at += 4
        mu = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        logvar = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        price, state = listen_to_code(mu, logvar, kl_line, var_line)
        for p, s in zip(price, state):
            print("%.6f %d" % (p, s))


main()
