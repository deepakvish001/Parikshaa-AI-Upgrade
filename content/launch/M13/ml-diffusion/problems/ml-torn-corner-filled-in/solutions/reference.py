import sys
import numpy as np


def fill_corner(photo, known, beta, J, R, guess, noise):
    T = len(beta)
    share = np.concatenate(([1.0], np.cumprod(1 - beta)))
    ups = np.zeros(T + 1, dtype=np.int64)
    x, day, asked, at = noise[0], T, 0, 1
    while day > 0:
        step, now, before = beta[day - 1], share[day], share[day - 1]
        e = guess(x, day)
        asked += 1
        z = noise[at]
        at += 1
        torn = (x - step / np.sqrt(1 - now) * e) / np.sqrt(1 - step)
        torn = torn + np.sqrt(step * (1 - before) / (1 - now)) * z
        old = np.sqrt(before) * photo + np.sqrt(1 - before) * z
        x = np.where(known, old, torn)
        day -= 1
        # after an up move the next one is always down, so one check here is enough
        if day >= J and day % J == 0 and day + J <= T and ups[day] < R - 1:
            ups[day] += 1
            keep = share[day + J] / share[day]
            x = np.sqrt(keep) * x + np.sqrt(1 - keep) * noise[at]
            at += 1
            day += J
    return x, asked


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        T, J, R, B, D, M = (int(v) for v in data[at:at + 6])
        at += 6
        beta, photo, known, A, b = take(T), take(D), take(D) == 1, take(D, D), take(D)
        guess = lambda x, day: x @ A.T + day / T * b
        x, asked = fill_corner(photo, known, beta, J, R, guess, take(M, B, D))
        print(asked)
        for row in x.tolist():
            print(" ".join("%.6f" % v for v in row))


main()
