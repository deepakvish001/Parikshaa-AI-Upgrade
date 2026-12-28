import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        k, d, c = int(next(data)), int(next(data)), int(next(data))
        sizes = [int(next(data)) for _ in range(k)]
        layers = []
        wide = d
        for q in sizes:
            W = [[float(next(data)) for _ in range(q)] for _ in range(wide)]
            layers.append((W, [float(next(data)) for _ in range(q)]))
            wide = q
        asleep = [set(range(q)) for q in sizes]
        for _ in range(c):
            for _ in range(int(next(data))):
                h = [float(next(data)) for _ in range(d)]
                for i, (W, b) in enumerate(layers):
                    new = []
                    for u in range(sizes[i]):
                        z = b[u]
                        for j in range(len(h)):
                            z += h[j] * W[j][u]
                        new.append(z if z > 0 else 0.0)
                        if z > 0:
                            asleep[i].discard(u)
                    h = new
        print(" ".join("%.8f" % (len(asleep[i]) / sizes[i]) for i in range(k)))


main()
