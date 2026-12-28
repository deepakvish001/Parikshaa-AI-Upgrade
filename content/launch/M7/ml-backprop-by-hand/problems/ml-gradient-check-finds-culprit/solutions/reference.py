import sys
import numpy as np


def loss(X, Y, p):
    P = np.tanh(X @ p["W1"] + p["b1"]) @ p["W2"] + p["b2"]
    return float(((P - Y) ** 2).sum()) / len(X)


def find_culprit(X, Y, params, claimed, eps, limit):
    work = {name: params[name].copy() for name in params}
    worst, who, where = -1.0, "none", ()
    for name in ("W1", "b1", "W2", "b2"):
        array = work[name]
        for place in np.ndindex(array.shape):
            old = array[place]
            array[place] = old + eps
            up = loss(X, Y, work)
            array[place] = old - eps
            down = loss(X, Y, work)
            array[place] = old
            g = (up - down) / (2 * eps)
            c = claimed[name][place]
            r = abs(g - c) / max(abs(g), abs(c), 0.001)
            if r > worst:
                worst, who, where = r, name, place
    if worst > limit:
        return who, where, worst
    return "none", (), worst


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        n, d, h, k = (int(v) for v in data[at:at + 4])
        eps, limit = float(data[at + 4]), float(data[at + 5])
        at += 6
        X, Y = take(n, d), take(n, k)
        params = {"W1": take(d, h), "b1": take(h), "W2": take(h, k), "b2": take(k)}
        claimed = {"W1": take(d, h), "b1": take(h), "W2": take(h, k), "b2": take(k)}
        name, place, error = find_culprit(X, Y, params, claimed, eps, limit)
        print(name, *place, "%.6f" % error)


main()
