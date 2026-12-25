import sys


def count_starter_wins(l, r):
    # Count tickets l..r on which the first player finishes ahead.
    def upto(n):
        loose = {}
        tight = None
        for i, ch in enumerate(str(n)):
            b = int(ch)
            after = {}
            for (value, held), ways in loose.items():
                for d in range(10):
                    key = (d - min(value, held), value - d)
                    after[key] = after.get(key, 0) + ways
            for d in range(1, b if i == 0 else 10):
                after[(d, -d)] = after.get((d, -d), 0) + 1
            if i == 0:
                tight = (b, -b) if b else None
            else:
                value, held = tight
                for d in range(b):
                    key = (d - min(value, held), value - d)
                    after[key] = after.get(key, 0) + 1
                tight = (b - min(value, held), value - b)
            loose = after  # viz: digit
        wins = sum(ways for (value, held), ways in loose.items() if value >= 0)
        if tight is not None and tight[0] >= 0:
            wins += 1
        return wins

    return upto(r) - upto(l - 1)


def main():
    l, r = map(int, sys.stdin.read().split())
    print(count_starter_wins(l, r))


main()
