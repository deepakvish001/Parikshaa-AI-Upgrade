import sys


def widest_row(n, left, right):
    # Junctions 1..n, junction 1 is on top, 0 means no junction. Return the largest width.
    level = [(1, 0)]
    best = 0
    while level:
        first = level[0][1]
        width = level[-1][1] - first + 1
        if width < best:
            break
        best = width
        below = []
        for x, p in level:
            p -= first
            if left[x]:
                below.append((left[x], 2 * p))
            if right[x]:
                below.append((right[x], 2 * p + 1))
        level = below
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(widest_row(n, [0] + d[1::2], [0] + d[2::2]))


main()
