import sys


def best_partner(m, a, f, v):
    size = 1 << m
    top = [0] * size
    who = [0] * size
    other = [0] * size
    for x, g, w in zip(a, f, v):
        if w > top[x]:
            if who[x] != g:
                other[x] = top[x]
            top[x] = w
            who[x] = g
        elif g != who[x] and w > other[x]:
            other[x] = w
    for bit in range(m):
        step = 1 << bit
        for start in range(step, size, 2 * step):
            for t in range(start, start + step):
                s = t - step
                w = top[s]
                if not w:
                    continue
                g = who[s]
                if w > top[t]:
                    rest = top[t] if who[t] != g else other[t]
                    other[t] = rest if rest > other[s] else other[s]
                    top[t] = w
                    who[t] = g
                else:
                    rest = w if g != who[t] else other[s]
                    if rest > other[t]:
                        other[t] = rest
    out = []
    for x, g in zip(a, f):
        t = (size - 1) ^ x
        price = top[t] if who[t] != g else other[t]  # viz: ask
        out.append(price if price else -1)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a, f, v = data[2:2 + n], data[2 + n:2 + 2 * n], data[2 + 2 * n:]
    print(*best_partner(m, a, f, v))


main()
