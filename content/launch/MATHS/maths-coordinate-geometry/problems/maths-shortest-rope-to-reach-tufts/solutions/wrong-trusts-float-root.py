import sys
from math import isqrt


def shortest_rope(px, py, x, y, k):
    # Return (r, reached).
    far = []
    for a, b in zip(x, y):
        far.append((a - px) * (a - px) + (b - py) * (b - py))  # viz: measure
    far.sort()
    need = far[k - 1]
    r = int(need ** 0.5)
    if need ** 0.5 > r:
        r += 1
    reached = k
    while reached < len(far) and far[reached] <= r * r:
        reached += 1
    return r, reached


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, px, py = d[:4]
    print(*shortest_rope(px, py, d[4::2], d[5::2], k))


main()
