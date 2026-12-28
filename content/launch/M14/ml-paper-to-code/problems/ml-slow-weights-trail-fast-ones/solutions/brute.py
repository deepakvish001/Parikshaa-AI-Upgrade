import sys


def cycle(phi, v, h, lr, beta, k, a, mode):
    fast, speed = phi, v
    for _ in range(k):
        speed = beta * speed + h * fast
        fast = fast - lr * speed
    phi_new = phi + a * (fast - phi)
    if mode == "reset":
        speed = 0.0
    elif mode == "blend":
        speed = a * speed + (1 - a) * v
    return phi_new, speed


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, m, b, T, k, c = [int(next(data)) for _ in range(6)]
        mode = next(data)
        lr, beta, a = [float(next(data)) for _ in range(3)]
        X, y = [], []
        for _ in range(n):
            X.append([float(next(data)) for _ in range(m)])
            y.append(float(next(data)))
        slow = [float(next(data)) for _ in range(m)]
        hs = [float(next(data)) for _ in range(c)]
        fast, v, u = slow[:], [0.0] * m, [0.0] * m
        losses = []
        place = 0
        for step in range(1, T + 1):
            g = [0.0] * m
            for _ in range(b):
                x = X[place]
                gap = sum(p * q for p, q in zip(x, fast)) - y[place]
                for f in range(m):
                    g[f] += gap * x[f] / b
                place = (place + 1) % n
            for f in range(m):
                v[f] = beta * v[f] + g[f]
                fast[f] -= lr * v[f]
            if step % k == 0:
                for f in range(m):
                    slow[f] = (1 - a) * slow[f] + a * fast[f]
                    fast[f] = slow[f]
                    if mode == "reset":
                        v[f] = 0.0
                    if mode == "blend":
                        v[f] = u[f] = a * v[f] + (1 - a) * u[f]
                losses.append(sum((sum(p * q for p, q in zip(x, slow)) - z) ** 2 for x, z in zip(X, y)) / (2 * n))
        rates = []
        for h in hs:
            p, r = cycle(1.0, 0.0, h, lr, beta, k, a, mode)
            q, s = cycle(0.0, 1.0, h, lr, beta, k, a, mode)
            half, det = (p + s) / 2, p * s - q * r
            inside = half * half - det
            rates.append(abs(half) + inside ** 0.5 if inside >= 0 else det ** 0.5)
        for row in (losses, slow, fast, v, rates):
            print(" ".join("%.8f" % z for z in row))


main()
