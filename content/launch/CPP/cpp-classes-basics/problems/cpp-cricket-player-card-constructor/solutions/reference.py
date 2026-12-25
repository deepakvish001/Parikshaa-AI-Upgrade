import sys


def main():
    it = iter(sys.stdin.read().split())
    n, q = int(next(it)), int(next(it))
    cards = []
    for _ in range(n):
        kind = next(it)
        name = next(it)
        jersey = int(next(it))
        matches = runs = 0
        if kind == "2":
            matches = int(next(it))
            runs = int(next(it))
            if matches == 0:
                runs = 0
        if jersey not in range(1, 100):
            jersey = 0
        cards.append((name, jersey, matches, runs, []))
    for _ in range(q):
        i, r = int(next(it)), int(next(it))
        cards[i - 1][4].append(r)
    for name, jersey, matches, runs, new in cards:
        print(name, jersey, matches + len(new), runs + sum(new))


main()
