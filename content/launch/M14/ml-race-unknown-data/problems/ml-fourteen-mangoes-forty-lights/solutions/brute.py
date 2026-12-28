import sys


def guess_sweetness(light, sweet, fresh):
    n, d = len(light), len(light[0])
    mean = [sum(row[j] for row in light) / n for j in range(d)]
    spread = [(sum((row[j] - mean[j]) ** 2 for row in light) / n) ** 0.5 for j in range(d)]
    use = [j for j in range(d) if spread[j] > 1e-9]
    a = [[(row[j] - mean[j]) / spread[j] for j in use] for row in light]
    b = [[(row[j] - mean[j]) / spread[j] for j in use] for row in fresh]
    middle = sum(sweet) / n
    price = 0.1 * max(1, len(use))
    table = []
    for i in range(n):
        row = [sum(u * v for u, v in zip(a[i], a[k])) for k in range(n)]
        row[i] += price
        table.append(row + [sweet[i] - middle])
    for i in range(n):
        for k in range(i + 1, n):
            f = table[k][i] / table[i][i]
            for c in range(i, n + 1):
                table[k][c] -= f * table[i][c]
    pull = [0.0] * n
    for i in range(n - 1, -1, -1):
        rest = sum(table[i][c] * pull[c] for c in range(i + 1, n))
        pull[i] = (table[i][n] - rest) / table[i][i]
    w = [sum(pull[i] * a[i][j] for i in range(n)) for j in range(len(use))]
    return [middle + sum(u * v for u, v in zip(row, w)) for row in b]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        light, sweet, fresh = [], [], []
        for i in range(n + m):
            row = [float(v) for v in data[at:at + d]]
            at += d
            if i < n:
                light.append(row)
                sweet.append(float(data[at]))
                at += 1
            else:
                fresh.append(row)
        print(" ".join("%.4f" % v for v in guess_sweetness(light, sweet, fresh)))


main()
