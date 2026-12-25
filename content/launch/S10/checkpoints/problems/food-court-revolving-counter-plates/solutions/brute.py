import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, size = int(data[0]), int(data[1])
    plates = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    best = None
    for order in itertools.permutations(plates):
        now = 0
        for at, eat in order:
            now += (at - now) % size + eat
        if best is None or now < best:
            best = now
    print(best)


main()
