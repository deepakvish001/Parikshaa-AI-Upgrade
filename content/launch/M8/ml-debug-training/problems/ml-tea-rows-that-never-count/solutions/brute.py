import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, epochs, size, every = (int(next(data)) for _ in range(5))
        lr, limit = float(next(data)), float(next(data))
        w = [float(next(data)) for _ in range(d)]
        rows = [[float(next(data)) for _ in range(d + 1)] for _ in range(n)]
        lengths = []
        block = size * every
        for _ in range(epochs):
            first = 0
            while first < n:
                group = rows[first:first + block]
                first += block
                g = [0.0] * d
                for row in group:
                    miss = sum(row[j] * w[j] for j in range(d)) - row[d]
                    for j in range(d):
                        g[j] += 2 * miss * row[j] / len(group)
                s = sum(q * q for q in g) ** 0.5
                lengths.append(s)
                if s > limit:
                    g = [q * limit / s for q in g]
                w = [a - lr * b for a, b in zip(w, g)]
        print(" ".join("%.8f" % z for z in w))
        print(" ".join("%.8f" % z for z in lengths))


main()
