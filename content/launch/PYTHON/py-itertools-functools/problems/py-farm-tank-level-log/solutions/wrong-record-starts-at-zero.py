import sys


from itertools import accumulate


def tank_log(start, cap, changes):
    def step(level, change):
        return min(cap, max(0, level + change))

    levels = list(accumulate(changes, step, initial=start))
    highest = list(accumulate(levels[:-1], max, initial=0))
    return levels, highest


def main():
    n, start, cap = map(int, sys.stdin.readline().split())
    changes = list(map(int, sys.stdin.readline().split()))
    levels, highest = tank_log(start, cap, changes)
    print(*levels)
    print(*highest)


main()
