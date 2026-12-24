import sys


def main():
    data = sys.stdin.read().split()
    n, p, q = int(data[0]), int(data[1]), int(data[2])
    s = data[3]
    best = 0
    for i in range(n):
        wins = losses = 0
        for j in range(i, n):
            if s[j] == "W":
                wins += 1
            elif s[j] == "L":
                losses += 1
            if wins * q == losses * p:
                best = max(best, j - i + 1)
    print(best)


main()
