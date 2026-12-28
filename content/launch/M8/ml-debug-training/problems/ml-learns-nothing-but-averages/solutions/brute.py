import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, k, size, epochs = (int(next(data)) for _ in range(5))
        lr = float(next(data))
        rides = []
        for _ in range(n):
            x = [float(next(data)) for _ in range(d)]
            rides.append((x, [float(next(data)) for _ in range(k)]))
        W = [[float(next(data)) for _ in range(k)] for _ in range(d)]
        b = [float(next(data)) for _ in range(k)]

        def errors(ride):
            x, y = ride
            return [sum(x[j] * W[j][c] for j in range(d)) + b[c] - y[c] for c in range(k)]

        losses = []
        for _ in range(epochs):
            todo = [int(next(data)) for _ in range(n)]
            while todo:
                batch, todo = todo[:size], todo[size:]
                found = [(rides[i][0], errors(rides[i])) for i in batch]
                for c in range(k):
                    for j in range(d):
                        W[j][c] -= lr * 2 * sum(x[j] * e[c] for x, e in found) / len(batch)
                    b[c] -= lr * 2 * sum(e[c] for x, e in found) / len(batch)
            losses.append(sum(v * v for ride in rides for v in errors(ride)) / n)
        for row in W + [b, losses]:
            print(" ".join("%.8f" % v for v in row))


main()
