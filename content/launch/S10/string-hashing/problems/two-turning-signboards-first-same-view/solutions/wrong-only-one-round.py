import sys
from bisect import bisect_left

M = (1 << 61) - 1
B = 131542391


def windows(s, w):
    n = len(s)
    h = [0]
    for i in range(n + w):
        h.append((h[-1] * B + ord(s[i % n])) % M)
    top = pow(B, w, M)
    return [(h[i + w] - h[i] * top) % M for i in range(n)]


def first_match(a, b, w):
    n, m = len(a), len(b)
    g, y = n, m
    while y:
        g, y = y, g % y
    step = m // g
    inverse = pow(n // g, -1, step) if step > 1 else 0
    keys = {}
    for j, h in enumerate(windows(b, w)):
        keys.setdefault((h, j % g), []).append(j // g * inverse % step)
    for found in keys.values():
        found.sort()
    best = -1
    for i, h in enumerate(windows(a, w)):
        found = keys.get((h, i % g))
        if found:
            u = i // g * inverse % step
            at = bisect_left(found, u)  # viz: near
            k = (found[at % len(found)] - u) % step
            t = i + n * k
            if best < 0 or t < best:
                best = t  # viz: better
    return best if best < max(n, m) else -1


def main():
    data = sys.stdin.read().split()
    print(first_match(data[3], data[4], int(data[2])))


main()
