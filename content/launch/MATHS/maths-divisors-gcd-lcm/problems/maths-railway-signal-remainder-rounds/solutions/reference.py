import sys


def slowest_pair(pairs):
    # pairs is a list of (a, b). Return (pair number, rounds).
    best, most = 0, -1
    for number, (a, b) in enumerate(pairs, 1):
        x, y = max(a, b), min(a, b)
        rounds = 0
        while y:
            x, y = y, x % y  # viz: round
            rounds += 1
        if rounds > most:
            best, most = number, rounds
    return best, most


def main():
    data = list(map(int, sys.stdin.read().split()))
    pairs = [(data[2 * i + 1], data[2 * i + 2]) for i in range(data[0])]
    print(*slowest_pair(pairs))


main()
