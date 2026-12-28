import sys


def follow(raw, inside, decoupled, steps, lr, b1, b2, eps, wd, a, b, x0):
    d = len(a)
    x = [float(p) for p in x0]
    first = [0.0] * d
    second = [0.0] * d
    out = []
    p1 = p2 = 1.0
    for _ in range(steps):
        p1 *= b1
        p2 *= b2
        loss = 0.0
        for i in range(d):
            old = x[i]
            g = a[i] * (old - b[i])
            if not decoupled:
                g += wd * old
            first[i] = b1 * first[i] + (1 - b1) * g
            second[i] = b2 * second[i] + (1 - b2) * g * g
            top, low = first[i], second[i]
            if not raw:
                top /= 1 - p1
                low /= 1 - p2
            div = math.sqrt(low + eps) if inside else math.sqrt(low) + eps
            new = old - lr * top / div
            if decoupled:
                new -= lr * wd * old
            x[i] = new
            loss += 0.5 * a[i] * (new - b[i]) ** 2
        out.append(loss)
    return out, x


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(count, kind=float):
        nonlocal at
        at += count
        return [kind(v) for v in data[at - count:at]]

    for _ in range(take(1, int)[0]):
        d = take(1, int)[0]
        hyper = take(5)
        a, b, x0 = take(d), take(d), take(d)
        r = take(1, int)[0]
        seen = take(r, int)
        told = take(r)
        asked = take(take(1, int)[0], int)
        table = []
        for raw in (False, True):
            for inside in (False, True):
                for dec in (False, True):
                    path, _x = follow(raw, inside, dec, seen[-1], *hyper, a, b, x0)
                    table.append((max(abs(path[k - 1] - v) for k, v in zip(seen, told)), raw, inside, dec))
        best = min(range(8), key=lambda c: table[c][0])
        path, x = follow(*table[best][1:], asked[-1], *hyper, a, b, x0)
        print(" ".join("%.8f" % row[0] for row in table))
        print(best)
        print(" ".join("%.8f" % path[k - 1] for k in asked))
        print(" ".join("%.8f" % v for v in x))


import math

main()
