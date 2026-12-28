import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, steps = (int(next(data)) for _ in range(3))
        lr, beta, b = (float(next(data)) for _ in range(3))
        w = [float(next(data)) for _ in range(d)]
        photos = []
        for _ in range(n):
            x = [int(next(data)) / 128 - 1 for _ in range(d)]
            photos.append((x, float(next(data))))
        speed = [0.0] * (d + 1)
        losses = []
        for _ in range(steps):
            pull = [0.0] * (d + 1)
            loss = 0.0
            for x, y in photos:
                e = b - y
                for j in range(d):
                    e += x[j] * w[j]
                loss += e * e
                for j in range(d):
                    pull[j] += 2 * e * x[j] / n
                pull[d] += 2 * e / n
            losses.append(loss / n)
            speed = [beta * s - lr * p for s, p in zip(speed, pull)]
            w = [w[j] + speed[j] for j in range(d)]
            b += speed[d]
        for row in (w, [b], losses):
            print(" ".join("%.8f" % v for v in row))


main()
