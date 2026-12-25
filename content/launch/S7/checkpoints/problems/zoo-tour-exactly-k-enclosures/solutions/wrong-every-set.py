import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    joy = data[2:n + 2]
    rest = data[n + 2:]
    best = None
    for pick in itertools.combinations(range(1, n), k - 1):
        chosen = {0, *pick}
        if any(rest[2 * (i - 1)] - 1 not in chosen for i in pick):
            continue
        score = joy[0] + sum(joy[i] - 2 * rest[2 * (i - 1) + 1] for i in pick)
        if best is None or score > best:
            best = score
    print(best)


main()
