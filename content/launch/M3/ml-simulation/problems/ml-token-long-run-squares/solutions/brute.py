import sys
from fractions import Fraction


def steps_to(chance, goal):
    n = len(chance)
    rows = []
    for i in range(n):
        row = [(1 if i == j else 0) - (chance[i][j] if i != goal and j != goal else 0) for j in range(n)]
        rows.append([Fraction(x) for x in row] + [Fraction(0 if i == goal else 1)])
    for c in range(n):
        p = next(r for r in range(c, n) if rows[r][c] != 0)
        rows[c], rows[p] = rows[p], rows[c]
        rows[c] = [x / rows[c][c] for x in rows[c]]
        for r in range(n):
            if r != c and rows[r][c] != 0:
                rows[r] = [x - rows[r][c] * y for x, y in zip(rows[r], rows[c])]
    return [row[n] for row in rows]


def long_run(counts, goal):
    n = len(counts)
    chance = [[Fraction(x, sum(row)) for x in row] for row in counts]
    returns = []
    for j in range(n):
        steps = steps_to(chance, j)
        returns.append(1 + sum(p * h for p, h in zip(chance[j], steps)))
        if j == goal:
            answer = steps
    return [1 / x for x in returns], answer, returns[goal]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, goal = data[at], data[at + 1]
        at += 2
        counts = [data[at + i * n:at + i * n + n] for i in range(n)]
        at += n * n
        shares, steps, back = long_run(counts, goal)
        print(" ".join("%.9f" % x for x in shares))
        print(" ".join("%.9f" % x for x in steps))
        print("%.9f" % back)


main()
