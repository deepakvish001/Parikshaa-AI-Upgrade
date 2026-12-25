import sys


def tank_log(start, cap, changes):
    # TODO: return the list of levels and the list of highest levels
    return [], []


def main():
    n, start, cap = map(int, sys.stdin.readline().split())
    changes = list(map(int, sys.stdin.readline().split()))
    levels, highest = tank_log(start, cap, changes)
    print(*levels)
    print(*highest)


main()
