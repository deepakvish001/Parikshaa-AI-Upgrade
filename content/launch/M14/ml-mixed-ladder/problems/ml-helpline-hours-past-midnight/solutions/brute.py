import sys
from itertools import permutations


def least_shift_cost(times, old, new, day, later, earlier):
    start = [t for t, c in zip(times, old) for _ in range(c)]
    goal = [t for t, c in zip(times, new) for _ in range(c)]

    def ring(a, b):
        return min((b - a) % day * later, (a - b) % day * earlier)

    def straight(a, b):
        return (b - a) * later if b >= a else (a - b) * earlier

    best = [None, None]
    for order in permutations(goal):
        for which, price in enumerate((ring, straight)):
            cost = sum(price(a, b) for a, b in zip(start, order))
            if best[which] is None or cost < best[which]:
                best[which] = cost
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, day, later, earlier = data[at:at + 4]
        at += 4
        rows = [data[at + n * i:at + n * (i + 1)] for i in range(3)]
        at += 3 * n
        print("%d %d" % tuple(least_shift_cost(*rows, day, later, earlier)))


main()
