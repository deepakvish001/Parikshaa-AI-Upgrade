import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a = data[0], data[1:]
    best = None
    for moved in itertools.combinations(range(n), min(3, n)):
        stay = [a[i] for i in range(n) if i not in moved]
        spread = max(stay) - min(stay) if stay else 0
        if best is None or spread < best:
            best = spread
    print(best)


import itertools

main()
