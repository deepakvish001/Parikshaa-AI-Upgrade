import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    round_length = a
    while round_length % b:
        round_length += a
    good = [d for d in range(a, round_length + 1, a) if d % b]
    rest = n % round_length
    print(n // round_length * len(good) + len([d for d in good if d <= rest]))


main()
