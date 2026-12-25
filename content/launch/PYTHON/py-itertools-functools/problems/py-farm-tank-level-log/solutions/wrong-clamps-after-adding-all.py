import sys


from itertools import accumulate


def tank_log(start, cap, changes):
    def step(level, change):
        return min(cap, max(0, level + change))

    levels = [min(cap, max(0, t)) for t in accumulate(changes, initial=start)]
    highest = list(accumulate(levels, max))
    return levels, highest


def main():
    n, start, cap = map(int, sys.stdin.readline().split())
    changes = list(map(int, sys.stdin.readline().split()))
    levels, highest = tank_log(start, cap, changes)
    print(*levels)
    print(*highest)


main()
