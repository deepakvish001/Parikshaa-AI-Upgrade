import sys
import math


def likeness(A, B, kind, gamma, c, degree):
    table = []
    for a in A:
        row = []
        for b in B:
            if kind == "poly":
                row.append((gamma * sum(p * q for p, q in zip(a, b)) + c) ** degree)
            else:
                row.append(math.exp(-gamma * sum((p - q) ** 2 for p, q in zip(a, b))))
        table.append(row)
    return table


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        kind, gamma, c, degree = data[at + 3], float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        at += 7
        rows = []
        for _ in range(n + m):
            rows.append([float(v) for v in data[at:at + d]])
            at += d
        table = likeness(rows[:n], rows[n:], kind, gamma, c, degree)
        for row in table:
            print("%.10e %.10e %.10e" % (sum(row) / m, row[0], row[-1]))
        if kind == "rbf":
            print("above %d" % sum(1 for row in table for v in row if v > 1))


main()
