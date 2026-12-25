import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    moves = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    rooms = sorted({x for m in moves for x in m})
    extra, missing = [], []
    for room in rooms:
        change = sum(t == room for f, t in moves) - sum(f == room for f, t in moves)
        extra += [room] * max(change, 0)
        missing += [room] * max(-change, 0)
    best = None
    for order in set(itertools.permutations(missing)):
        cost = sum(1 if a // 100 == b // 100 else 3 for a, b in zip(extra, order))
        best = cost if best is None else min(best, cost)
    print(best)


main()
