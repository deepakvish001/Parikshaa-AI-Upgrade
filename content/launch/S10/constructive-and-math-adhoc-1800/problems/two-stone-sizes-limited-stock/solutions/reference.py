import sys


def inverse(x, m):
    old, cur, u, v = x % m, m, 1, 0
    while cur:
        q = old // cur
        old, cur = cur, old - q * cur
        u, v = v, u - q * v
    return u % m


def stones_needed(a, b, p, s, loads):
    g, h = a, b
    while h:
        g, h = h, g % h
    step = b // g
    inv = inverse(a // g, step)
    out = []
    for w in loads:
        best = -1
        if w % g == 0:
            x0 = (w // g) % step * inv % step
            left = max(-p, -((b * s - w) // a))
            right = min(p, (w + b * s) // a)
            first = left + (x0 - left) % step
            last = right - (right - x0) % step
            if first <= last:
                spots = [first, last]
                for bend in (0, w // a):
                    near = bend - (bend - x0) % step
                    spots += [near, near + step]
                for x in spots:
                    x = min(max(x, first), last)
                    stones = abs(x) + abs((w - a * x) // b)
                    if best < 0 or stones < best:
                        best = stones
        out.append(best)  # viz: serve
    return out


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(*stones_needed(d[1], d[2], d[3], d[4], d[5:]))


main()
