import sys


def most_wins(n, m, d, h, v):
    h = sorted(h, reverse=True)
    v = sorted(v)
    wins = 0
    for x in h:
        if wins < m and x - v[len(v) - 1 - wins] >= d:
            wins += 1
    return wins


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    print(most_wins(n, m, d, data[3:3 + n], data[3 + n:]))


main()
