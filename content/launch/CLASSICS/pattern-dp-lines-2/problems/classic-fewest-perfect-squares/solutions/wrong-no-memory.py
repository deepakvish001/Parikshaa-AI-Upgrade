import sys

sys.setrecursionlimit(200000)


def go(m):
    if m == 0:
        return 0
    best = m
    side = 1
    while side * side <= m:
        best = min(best, 1 + go(m - side * side))
        side += 1
    return best


print(go(int(sys.stdin.read())))
