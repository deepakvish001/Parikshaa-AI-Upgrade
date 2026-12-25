import sys


def matches_played(n, p):
    # n players, the champion starts at seat p. Return her number of matches.
    played = 0
    while n > 1:
        if p != n or n % 2 == 0:
            played += 1
        p = (p + 1) // 2
        n = (n + 1) // 2  # viz: round
    return played


def main():
    data = list(map(int, sys.stdin.read().split()))
    print("\n".join(str(matches_played(data[1 + 2 * q], data[2 + 2 * q])) for q in range(data[0])))


main()
