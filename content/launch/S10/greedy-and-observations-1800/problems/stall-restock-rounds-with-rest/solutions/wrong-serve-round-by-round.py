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
    left = list(a)
    last = set()
    rounds = 0
    while any(left):
        order = sorted((i for i in range(len(left)) if left[i] and i not in last), key=lambda i: -left[i])[:k]
        for i in order:
            left[i] -= 1
        last = set(order)
        rounds += 1
    return rounds


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(fewest_rounds(d[1], d[2:]))


main()
