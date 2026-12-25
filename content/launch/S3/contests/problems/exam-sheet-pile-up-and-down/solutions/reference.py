import sys


def sheet_passes(pile):
    # pile[i] is the roll number of the sheet at place i from the top. Return (passes, looks).
    n = len(pile)
    place = [0] * (n + 1)
    for i, roll in enumerate(pile):
        place[roll] = i + 1
    passes, step, at = 1, 1, 0
    for roll in range(1, n + 1):
        if (place[roll] - at) * step < 0:
            passes += 1
            step = -step
        at = place[roll]  # viz: take
    last = at if step > 0 else n + 1 - at
    return passes, (passes - 1) * n + last


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*sheet_passes(data[1 : 1 + data[0]]))


main()
