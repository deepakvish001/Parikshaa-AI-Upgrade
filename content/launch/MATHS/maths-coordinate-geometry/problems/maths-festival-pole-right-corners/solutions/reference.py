import sys


def right_corners(n, x, y):
    # poles are (x[i], y[i]). Return (total, best pole, its count).
    total, pole, best = 0, 1, 0
    for i in range(n):
        seen = {}
        for j in range(n):
            if j == i:
                continue
            dx, dy = x[j] - x[i], y[j] - y[i]
            g = gcd(dx, dy)
            dx, dy = dx // g, dy // g
            turns = 0
            while not (dx > 0 and dy >= 0):
                dx, dy = dy, -dx
                turns ^= 1
            pair = seen.get((dx, dy))
            if pair is None:
                pair = seen[(dx, dy)] = [0, 0]
            pair[turns] += 1
        here = 0
        for even, odd in seen.values():
            here += even * odd
        total += here  # viz: corner
        if here > best:
            pole, best = i + 1, here
    return total, pole, best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1::2]]
    y = [int(v) for v in data[2::2]]
    print(*right_corners(n, x, y))


from math import gcd
main()
