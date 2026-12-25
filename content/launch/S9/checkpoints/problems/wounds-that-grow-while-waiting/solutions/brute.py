import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    people = list(zip(data[1::2], data[2::2]))
    from itertools import permutations
    best = None
    for order in permutations(people):
        now = 0
        for a, b in order:
            now += a + b * now
        if best is None or now < best:
            best = now
    print(best % 1000000007)


main()
