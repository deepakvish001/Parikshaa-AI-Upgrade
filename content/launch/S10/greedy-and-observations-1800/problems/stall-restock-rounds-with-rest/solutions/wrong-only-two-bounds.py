import sys


def fewest_rounds(k, a):
    most = 0
    full = 0
    total = 0
    for i, x in enumerate(a):
        total += x
        if x > most:
            most, full = x, 1  # viz: top
        elif x == most:
            full += 1  # viz: same
    rounds = max(2 * most - 1, (total + k - 1) // k)
    if rounds == 2 * most - 1 and full > k:
        rounds += 0
    return rounds


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(fewest_rounds(d[1], d[2:]))


main()
