import sys
from fractions import Fraction


def write_step(table, dice, V):
    row, text = V, []
    for u in dice:
        T = sum(table[row])
        if T == 0:
            break
        target = Fraction(u) * T
        j, run = 0, table[row][0]
        while not run > target:
            j += 1
            run += table[row][j]
        if j == V:
            break
        text.append(j)
        row = j
    return text + [-1] * (len(dice) - len(text))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, L = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        table = []
        for _ in range(V + 1):
            table.append([int(x) for x in data[at:at + V + 1]])
            at += V + 1
        for _ in range(n):
            print(*write_step(table, data[at:at + L], V))
            at += L


main()
