import sys
from fractions import Fraction


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, hours = data[:3]
    speeds = data[3:3 + m]
    lots = [(data[3 + m + 2 * i], data[4 + m + 2 * i]) for i in range(n)]
    # x[i * m + j]: hours of lot i on machine j (hours that fit row by row and column by column can be scheduled)
    rows = []
    for i in range(n):
        rows.append([int(c // m == i) for c in range(n * m)] + [hours])
        rows.append([speeds[c % m] if c // m == i else 0 for c in range(n * m)] + [lots[i][0]])
    for j in range(m):
        rows.append([int(c % m == j) for c in range(n * m)] + [hours])
    size = len(rows)
    table = [[Fraction(x) for x in row[:-1]] + [Fraction(int(a == b)) for b in range(size)] + [Fraction(row[-1])]
             for a, row in enumerate(rows)]
    goal = [Fraction(-lots[c // m][1] * speeds[c % m]) for c in range(n * m)] + [Fraction(0)] * (size + 1)
    basis = [n * m + a for a in range(size)]
    while True:
        enter = next((c for c in range(n * m + size) if goal[c] < 0), None)
        if enter is None:
            break
        choices = [(table[a][-1] / table[a][enter], basis[a], a) for a in range(size) if table[a][enter] > 0]
        row = min(choices)[2]
        pivot = table[row][enter]
        table[row] = [x / pivot for x in table[row]]
        for other in table + [goal]:
            if other is not table[row] and other[enter] != 0:
                factor = other[enter]
                for c in range(len(other)):
                    other[c] -= factor * table[row][c]
        basis[row] = enter
    print(int(goal[-1]))


main()
