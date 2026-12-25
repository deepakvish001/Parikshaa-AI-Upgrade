import sys


def main():
    data = sys.stdin.read().split()
    n, L, p, q = [int(x) for x in data[:4]]
    rooms = [int(x) for x in data[4:]]
    best = None
    for choice in itertools.product((0, 1), repeat=n):
        at = [p, q]
        cost = run = 0
        last = -1
        for who, room in zip(choice, rooms):
            run = run + 1 if who == last else 1
            if run > L:
                break
            last = who
            cost += abs(at[who] - room)
            at[who] = room
        else:
            if best is None or cost < best:
                best = cost
    print(best)


import itertools
main()
