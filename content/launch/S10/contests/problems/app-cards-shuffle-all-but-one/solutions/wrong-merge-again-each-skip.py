import sys
import math


def merge(a, b, T):
    # A state is (r, m): t % m == r, or only t == r when m == 0; None has no night up to T.
    if a is None or b is None:
        return None
    r, m = a
    s, w = b
    if m == 0:
        return a if (r == s if w == 0 else r % w == s) else None
    if w == 0:
        return b if s % m == r else None
    g = math.gcd(m, w)
    if (s - r) % g:
        return None
    step = w // g
    x = r + m * ((s - r) // g * pow(m // g, -1, step) % step)
    if x > T:
        return None
    period = m * step
    return (x, period if period <= T else 0)


def first_night(n, k, T, p, start, want):
    cycle = [-1] * n
    place = [0] * n
    size = []
    for i in range(n):
        if cycle[i] < 0:
            x, c = i, 0
            while cycle[x] < 0:
                cycle[x] = len(size)
                place[x] = c
                c += 1
                x = p[x] - 1
            size.append(c)
    cards = []
    for j in range(k):
        s, w = start[j] - 1, want[j] - 1
        state = None
        if cycle[s] == cycle[w]:
            length = size[cycle[s]]
            r = (place[w] - place[s]) % length  # viz: card
            if r <= T:
                state = (r, length if length <= T else 0)
        cards.append(state)
    best = -1
    for skip in range(k):
        state = (0, 1)
        for j in range(k):
            if j != skip:
                state = merge(state, cards[j], T)
                if state is None:
                    break
        if state is not None and (best < 0 or state[0] < best):
            best = state[0]
    return best
    suffix = [(0, 1)] * (k + 1)
    for j in range(k - 1, -1, -1):
        suffix[j] = merge(cards[j], suffix[j + 1], T)
    before = (0, 1)
    best = -1
    for j in range(k):
        rest = merge(before, suffix[j + 1], T)  # viz: skip
        if rest is not None and (best < 0 or rest[0] < best):
            best = rest[0]
        before = merge(before, cards[j], T)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, T = data[0], data[1], data[2]
    p = data[3:3 + n]
    rest = data[3 + n:]
    print(first_night(n, k, T, p, rest[0::2], rest[1::2]))


main()
