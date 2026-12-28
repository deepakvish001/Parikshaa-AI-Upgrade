import sys


def train(rows, orders, size, lr):
    d = len(rows[0]) - 1
    p = [0.0] * (d + 1)
    losses = []
    for order in orders:
        held, total = 0, [0.0] * (d + 1)
        for place, i in enumerate(order):
            row = rows[i]
            miss = p[d] - row[d]
            for j in range(d):
                miss += row[j] * p[j]
            for j in range(d):
                total[j] += miss * row[j]
            total[d] += miss
            held += 1
            if held == size or place == len(order) - 1:
                for j in range(d + 1):
                    p[j] -= lr * total[j] / held
                held, total = 0, [0.0] * (d + 1)
        loss = 0.0
        for row in rows:
            loss += (sum(row[j] * p[j] for j in range(d)) + p[d] - row[d]) ** 2
        losses.append(loss / 2 / len(rows))
    return losses + p


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, E = (int(x) for x in data[at:at + 3])
        lr, m = float(data[at + 3]), int(data[at + 4])
        at += 5
        sizes = [int(x) for x in data[at:at + m]]
        at += m
        rows, orders = [], []
        for _ in range(n):
            rows.append([float(x) for x in data[at:at + d + 1]])
            at += d + 1
        for _ in range(E):
            orders.append([int(x) for x in data[at:at + n]])
            at += n
        for size in sizes:
            print(" ".join("%.9f" % v for v in train(rows, orders, size, lr)))


main()
