import sys


def product(M, v):
    return [sum(a * x for a, x in zip(row, v)) for row in M]


def relu(v):
    return [x if x > 0 else 0.0 for x in v]


def run(x, layers, doors):
    for W, b, D, U in layers:
        h = relu([s + c for s, c in zip(product(W, x), b)])
        if doors:
            back = product(U, relu(product(D, h)))
            x = [p + q for p, q in zip(h, back)]
        else:
            x = h
    return x


def through_layers(X, layers):
    outputs, drift = [], 0.0
    for x in X:
        with_doors, plain = run(x, layers, True), run(x, layers, False)
        outputs.append(with_doors)
        for p, q in zip(with_doors, plain):
            drift = max(drift, abs(p - q))
    trained = frozen = 0
    for W, b, D, U in layers:
        frozen += sum(len(row) for row in W) + len(b)
        trained += sum(len(row) for row in D) + sum(len(row) for row in U)
    return outputs, trained / (trained + frozen), drift


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, columns):
        nonlocal at
        got = []
        for _ in range(rows):
            got.append([float(x) for x in data[at:at + columns]])
            at += columns
        return got

    for _ in range(int(data[0])):
        d, L, n = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        layers = []
        for _ in range(L):
            k = int(data[at])
            at += 1
            W = table(d, d)
            b = table(1, d)[0]
            D = table(k, d)
            U = table(d, k)
            layers.append((W, b, D, U))
        outputs, share, drift = through_layers(table(n, d), layers)
        print("%.9f %.9f" % (share, drift))
        for row in outputs:
            print(" ".join("%.9f" % v for v in row))


main()
