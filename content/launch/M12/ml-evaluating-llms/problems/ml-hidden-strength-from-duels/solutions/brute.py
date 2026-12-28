import sys
import math


def fit(wins, a):
    k = len(wins)
    power = [1.0] * k
    total = [a + sum(row) for row in wins]
    met = [[wins[i][j] + wins[j][i] for j in range(k)] for i in range(k)]
    for _ in range(200000):
        moved = 0.0
        for i in range(k):
            below = 2 * a / (power[i] + 1)
            for j in range(k):
                if j != i:
                    below += met[i][j] / (power[i] + power[j])
            new = total[i] / below
            moved = max(moved, abs(new / power[i] - 1))
            power[i] = new
        if moved < 1e-13:
            break
    return power, met


def inverse_diagonal(table):
    k = len(table)
    rows = [list(row) + [1.0 if i == j else 0.0 for j in range(k)] for i, row in enumerate(table)]
    for c in range(k):
        best = max(range(c, k), key=lambda r: abs(rows[r][c]))
        rows[c], rows[best] = rows[best], rows[c]
        lead = rows[c][c]
        rows[c] = [v / lead for v in rows[c]]
        for r in range(k):
            if r != c:
                f = rows[r][c]
                rows[r] = [u - f * v for u, v in zip(rows[r], rows[c])]
    return [rows[i][k + i] for i in range(k)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, a = int(data[at]), float(data[at + 1])
        at += 2
        wins = [[float(x) for x in data[at + i * k:at + i * k + k]] for i in range(k)]
        at += k * k
        power, met = fit(wins, a)
        table = [[0.0] * k for _ in range(k)]
        for i in range(k):
            table[i][i] += 2 * a * power[i] / (1 + power[i]) ** 2
            for j in range(k):
                if i != j:
                    bend = met[i][j] * power[i] * power[j] / (power[i] + power[j]) ** 2
                    table[i][i] += bend
                    table[i][j] -= bend
        print(" ".join("%.6f" % math.log(x) for x in power))
        print(" ".join("%.6f" % math.sqrt(x) for x in inverse_diagonal(table)))


main()
