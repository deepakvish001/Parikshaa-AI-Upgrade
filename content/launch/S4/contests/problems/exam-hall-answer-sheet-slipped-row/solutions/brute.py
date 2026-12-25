import sys


def score(key, sheet):
    total = 0
    for right, mark in zip(key, sheet):
        if mark != ".":
            total += 3 if right == mark else -1
    return total


def main():
    n, key, sheet = sys.stdin.read().split()
    best = score(key, sheet)
    for p in range(int(n)):
        best = max(best, score(key, sheet[:p] + sheet[p + 1:] + "."))
    print(best)


main()
