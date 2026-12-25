import sys


def best_days(n, L, C, need, worth, seen):
    # need[s] and worth[s] for kinds s from 1; seen[0..n-1]. Return (score, days).
    scale = 1 << 18  # one number: score * scale - days, so fewer days win a tie
    half = 1
    while half < n:
        half *= 2
    low = -(1 << 60)
    top = [low] * (2 * half)
    extra = [0] * (2 * half)

    def pull(x):
        while x > 1:
            x >>= 1
            a, b = top[2 * x], top[2 * x + 1]
            top[x] = (a if a > b else b) + extra[x]

    def add(left, right, value):
        x, y = left + half, right + half
        while x < y:
            if x & 1:
                top[x] += value
                extra[x] += value
                x += 1
            if y & 1:
                y -= 1
                top[y] += value
                extra[y] += value
            x >>= 1
            y >>= 1
        pull(left + half)
        pull(right - 1 + half)

    def highest(left, right):
        x, y = left + half, right - 1 + half
        a, b = top[x], top[y]
        if x != y:
            while x ^ y > 1:
                if not x & 1 and top[x ^ 1] > a:
                    a = top[x ^ 1]
                if y & 1 and top[y ^ 1] > b:
                    b = top[y ^ 1]
                x >>= 1
                y >>= 1
                a += extra[x]
                b += extra[y]
            if b > a:
                a = b
            x >>= 1
            a += extra[x] if x else 0
        while x > 1:
            x >>= 1
            a += extra[x]
        return a

    places = [[0] for _ in worth]
    best = 0
    for i in range(1, n + 1):
        s = seen[i - 1]
        top[half + i - 1] = best - C * scale - 1
        pull(half + i - 1)
        at = places[s]
        at.append(i)
        have = len(at) - 2  # earlier sightings of s; at[t] is the place of the t-th one
        k = need[s]
        if k <= have + 1:
            add(at[have + 1 - k], at[have + 2 - k], worth[s] * scale)  # viz: gain
        if k <= have:
            add(at[have - k], at[have + 1 - k], -worth[s] * scale)  # viz: lose
        best = highest(max(0, i - L), i)  # viz: day
    score = (best + scale - 1) // scale
    return score, score * scale - best


def main():
    data = [int(v) for v in sys.stdin.buffer.read().split()]
    n, m, L, C = data[:4]
    need = [0] + data[4:4 + m]
    worth = [0] + data[4 + m:4 + 2 * m]
    print(*best_days(n, L, C, need, worth, data[4 + 2 * m:]))


main()
