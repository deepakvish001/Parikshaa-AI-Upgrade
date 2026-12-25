import sys
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    start = tuple(data[2:])
    goal = tuple(range(1, n + 1))
    came = {start: None}
    line = [start]
    for deck in line:
        if goal in came:
            break
        for spots in product(range(p), repeat=n):
            piles = [[] for _ in range(p)]
            for card, s in zip(deck, spots):
                piles[s].insert(0, card)
            after = tuple(card for pile in piles for card in pile)
            if after not in came:
                came[after] = (deck, spots)
                line.append(after)
    rounds = []
    at = goal
    while came[at] is not None:
        at, spots = came[at]
        rounds.append(spots)
    print(len(rounds))
    for spots in reversed(rounds):
        print(*[s + 1 for s in spots])


main()
