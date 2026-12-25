import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    squad = [0] + [int(x) for x in data[3:3 + n]]
    rest = [int(x) for x in data[3 + n:]]
    for order in itertools.permutations(range(1, n + 1)):
        place = {p: i for i, p in enumerate(order)}
        if any(place[rest[2 * i]] > place[rest[2 * i + 1]] for i in range(k)):
            continue
        together = True
        for s in set(squad[1:]) - {0}:
            spots = [place[p] for p in range(1, n + 1) if squad[p] == s]
            if max(spots) - min(spots) + 1 != len(spots):
                together = False
        if together:
            print(*order)
            return
    print(-1)


main()
