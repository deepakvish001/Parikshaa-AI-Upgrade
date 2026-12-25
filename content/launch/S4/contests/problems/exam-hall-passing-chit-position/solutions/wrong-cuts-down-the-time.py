import sys


def where_is_chit(n, s, t, dirs):
    # dirs[i] is the choice of seat i + 1. Return the seat, or 0.
    at = s - 1
    t %= 2 * n
    while t > 0:
        step = 1 if dirs[at] == "R" else -1
        to = at + step
        if to < 0 or to >= n:
            return 0
        if dirs[to] != dirs[at]:
            return (to if t % 2 else at) + 1
        at = to
        t -= 1  # viz: pass
    return at + 1


def main():
    data = sys.stdin.read().split()
    print(where_is_chit(int(data[0]), int(data[1]), int(data[2]), data[3]))


main()
