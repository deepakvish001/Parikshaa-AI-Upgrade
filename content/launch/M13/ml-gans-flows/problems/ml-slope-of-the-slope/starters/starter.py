import sys
import numpy as np


def slope_penalty(real, fake, mix, W, b, a, lam, bend):
    pass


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
