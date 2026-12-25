import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pairs = list(zip(data[1:n + 1], data[n + 1:]))
    wins = sum(1 for a, b in pairs if a > b)
    draws = sum(1 for a, b in pairs if a == b)
    print(3 * wins + draws)


main()
