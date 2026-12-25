import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:n]
    coal = [0] + data[n:2 * n]
    dust = [0] + data[2 * n:3 * n]
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[up[v]].append(v)
    best = [None] * (n + 1)
    for v in range(n, 0, -1):
        row = []  # row[left]: dust from above covers v and the left - 1 levels below it
        for left in range(n + 1):
            skip = sum(best[c][max(left - 1, 0)] for c in kids[v])
            if left == 0:
                take = coal[v] + sum(best[c][dust[v]] for c in kids[v])
                skip = max(skip, take)
            row.append(skip)
        best[v] = row
    print(best[1][0])


main()
