import sys


def winning_cuts(n, k, a, b):
    # a[i], b[i]: the sides of plot i + 1. Return (count, plot, c), or (0, 0, 0).
    plots = []
    total = 0
    for x, y in zip(a, b):
        if x < y:
            x, y = y, x
        steps = []
        while y:
            q = 0
            while x >= y:
                x -= y
                q += 1
            steps.append(q)
            x, y = y, x
        value, below = 0, 0
        for q in reversed(steps):
            below = value
            m = q % (k + 1)
            if m == 0:
                value = below
            else:
                value = m - 1 if m <= below else m  # viz: fold
        plots.append((steps[0], below, value))
        total ^= value
    count, first, cut = 0, 0, 0
    for i, (q, below, value) in enumerate(plots):
        target = total ^ value
        if target == value or target > k:
            continue
        if target == below:
            m = 0
        else:
            m = target + 1 if target < below else target
        c = (q - m) % (k + 1)
        if c <= q:
            count += 1
            if not first:
                first, cut = i + 1, c
    return count, first, cut


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*winning_cuts(data[0], data[1], data[2::2], data[3::2]))


main()
