import sys
from fractions import Fraction


def reduce(table, columns):
    table = [[Fraction(v) for v in row] for row in table]
    done = 0
    for c in range(columns):
        p = next((r for r in range(done, len(table)) if table[r][c] != 0), None)
        if p is None:
            continue
        table[done], table[p] = table[p], table[done]
        table[done] = [v / table[done][c] for v in table[done]]
        for r in range(len(table)):
            if r != done and table[r][c] != 0:
                k = table[r][c]
                table[r] = [a - k * b for a, b in zip(table[r], table[done])]
        done += 1
    return table[:done]


def smallest_weights(X, y):
    d = len(X[0])
    normal = [[sum(r[i] * r[j] for r in X) for j in range(d)] + [sum(r[i] * v for r, v in zip(X, y))] for i in range(d)]
    kept = reduce(normal, d)
    rank = len(kept)
    if rank == 0:
        return 0, [0] * d, [0] * d
    gram = [[sum(a * b for a, b in zip(p[:d], q[:d])) for q in kept] + [p[d]] for p in kept]
    mix = [row[rank] for row in reduce(gram, rank)]
    w = [sum(m * row[j] for m, row in zip(mix, kept)) for j in range(d)]
    fixed = [int(any(row[j] == 1 and sum(v != 0 for v in row[:d]) == 1 for row in kept)) for j in range(d)]
    return rank, w, fixed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        X, y = [], []
        for _ in range(n):
            row = [int(v) for v in data[at:at + d + 1]]
            X.append(row[:d])
            y.append(row[d])
            at += d + 1
        rank, w, fixed = smallest_weights(X, y)
        print(rank)
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%d" % v for v in fixed))


main()
