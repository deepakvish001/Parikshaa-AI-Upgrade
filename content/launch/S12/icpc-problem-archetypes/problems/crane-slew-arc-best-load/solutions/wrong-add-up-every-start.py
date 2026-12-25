import sys


def main():
    from functools import cmp_to_key
    data = list(map(int, sys.stdin.read().split()))
    n, a, b = data[:3]
    loads = [data[3 + 3 * i:6 + 3 * i] for i in range(n)]

    def half(v):
        if v[0] == 0 and v[1] == 0:
            return 0
        return 0 if v[1] > 0 or (v[1] == 0 and v[0] > 0) else 1

    def compare(u, v):
        if half(u) != half(v):
            return half(u) - half(v)
        c = u[0] * v[1] - u[1] * v[0]
        return -1 if c > 0 else (1 if c < 0 else 0)

    def is_zero(v):
        return v[1] == 0 and v[0] > 0

    starts = []
    for x, y, w in loads:
        starts.append((x, y))
        starts.append((x * a + y * b, y * a - x * b))
    best = 0
    for cx, cy in starts:
        closed = after = 0
        for x, y, w in loads:
            turned = (x * cx + y * cy, y * cx - x * cy)
            if compare(turned, (a, b)) <= 0:
                closed += w
                if not is_zero(turned):
                    after += w
        best = max(best, closed, after)
    print(best)


main()
