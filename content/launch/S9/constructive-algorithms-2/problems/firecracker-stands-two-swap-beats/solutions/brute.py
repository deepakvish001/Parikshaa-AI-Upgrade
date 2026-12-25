import sys


def matchings(free):
    if not free:
        yield []
        return
    first, rest = free[0], free[1:]
    yield from matchings(rest)
    for other in rest:
        left = [x for x in rest if x != other]
        for tail in matchings(left):
            yield [(first, other)] + tail


def apply(row, pairs):
    row = list(row)
    for i, j in pairs:
        row[i], row[j] = row[j], row[i]
    return row


def show(beats):
    print(len(beats))
    for pairs in beats:
        print(len(pairs))
        for i, j in pairs:
            print(i + 1, j + 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    row = data[1:]
    goal = list(range(1, n + 1))
    if row == goal:
        show([])
        return
    every = [m for m in matchings(list(range(n))) if m]
    for first in every:
        if apply(row, first) == goal:
            show([first])
            return
    for first in every:
        half = apply(row, first)
        for second in every:
            if apply(half, second) == goal:
                show([first, second])
                return


main()
