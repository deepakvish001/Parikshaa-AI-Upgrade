import sys


def outputs(W, x):
    layers = [x]
    for l, w in enumerate(W):
        z = [sum(layers[-1][i] * w[i][j] for i in range(len(w))) for j in range(len(w[0]))]
        layers.append(z if l == len(W) - 1 else [max(q, 0.0) for q in z])
    return layers


def slope(W, seen, ys, l, i, j):
    total = 0.0
    for layers, y in zip(seen, ys):
        move = [0.0] * len(W[l][0])
        move[j] = layers[l][i]
        for m in range(l + 1, len(W)):
            move = [q if layers[m][c] > 0 else 0.0 for c, q in enumerate(move)]
            move = [sum(move[a] * W[m][a][b] for a in range(len(move))) for b in range(len(W[m][0]))]
        total += 2 * (layers[-1][0] - y) * move[0]
    return total / len(ys)


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, L, phases = int(next(data)), int(next(data)), int(next(data))
        lr, mu, decay = float(next(data)), float(next(data)), float(next(data))
        wide = [int(next(data)) for _ in range(L + 1)]
        rows, ys = [], []
        for _ in range(n):
            rows.append([float(next(data)) for _ in range(wide[0])])
            ys.append(float(next(data)))
        W = [[[float(next(data)) for _ in range(wide[l + 1])] for _ in range(wide[l])] for l in range(L)]
        speed = {}
        for _ in range(phases):
            steps = int(next(data))
            fixed = [next(data) == "1" for _ in range(L)]
            for _ in range(steps):
                seen = [outputs(W, x) for x in rows]
                new = [[row[:] for row in w] for w in W]
                for l in range(L):
                    if not fixed[l]:
                        for i in range(wide[l]):
                            for j in range(wide[l + 1]):
                                push = mu * speed.get((l, i, j), 0.0) + slope(W, seen, ys, l, i, j) + decay * W[l][i][j]
                                speed[l, i, j] = push
                                new[l][i][j] -= lr * push
                W = new
            print("%.8f" % (sum((outputs(W, x)[-1][0] - y) ** 2 for x, y in zip(rows, ys)) / n))
            for w in W:
                print(" ".join("%.8f" % z for row in w for z in row))


main()
