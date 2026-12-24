import sys


def most_sacks(r, c, field):
    best = [0] * c
    for i in range(r):
        for j in range(c):
            came = best[j] if j == 0 else max(best[j], best[j - 1])
            best[j] = came + field[i][j]  # viz: plot
    return best[c - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    field = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    print(most_sacks(r, c, field))


main()
