import sys


def loss(rides, w, b, lam):
    top = bottom = 0.0
    for ride in rides:
        *x, y, s = ride
        guess = b
        for a, c in zip(x, w):
            guess += a * c
        top += s * (guess - y) ** 2
        bottom += s
    fit = top / bottom if bottom > 0 else 0.0
    return fit + lam * sum(c * c for c in w)


def main():
    data = sys.stdin.read().split()
    at = 1

    def row(count):
        nonlocal at
        at += count
        return [float(v) for v in data[at - count:at]]

    for _ in range(int(data[0])):
        n, d, q = (int(v) for v in row(3))
        lam = row(1)[0]
        rides = [row(d + 2) for _ in range(n)]
        for _ in range(q):
            *w, b = row(d + 1)
            out = [loss(rides, w, b, lam), (loss(rides, w, b + 1, lam) - loss(rides, w, b - 1, lam)) / 2]
            for k in range(d):
                up, down = w[:], w[:]
                up[k] += 1
                down[k] -= 1
                out.append((loss(rides, up, b, lam) - loss(rides, down, b, lam)) / 2)
            print(" ".join("%.9f" % v for v in out))


main()
