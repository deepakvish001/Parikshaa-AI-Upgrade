import sys


def closest_twins(t):
    # Return (smallest gap, kind), or (-1, -1).
    last = {}
    gap, kind = -1, -1
    for i, x in enumerate(t):
        if x in last and (gap == -1 or i - last[x] < gap):
            gap, kind = i - last[x], x
        last[x] = i  # viz: toy
    return gap, kind


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*closest_twins(data[1:]))


main()
