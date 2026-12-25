import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, t = data[:4]
    pots = {(data[4 + 2 * i], data[5 + 2 * i]) for i in range(k)}
    row = [[0] * (k + 1) for _ in range(m + 1)]
    for x in range(n + 1):
        for y in range(m + 1):
            here = [0] * (k + 1)
            if x == 0 and y == 0:
                here[0] = 1
            for e in range(k + 1):
                if x > 0:
                    here[e] += row[y][e]
                if y > 0:
                    here[e] += row[y - 1][e]
                here[e] %= 1000000007
            if (x, y) in pots:
                here = [0] + here[:k]
            row[y] = here
    print(row[m][t] if t <= k else 0)


main()
