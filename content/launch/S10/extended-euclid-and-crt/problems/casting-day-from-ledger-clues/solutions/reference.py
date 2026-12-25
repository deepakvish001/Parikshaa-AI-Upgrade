import sys
from math import gcd


def casting_day(N, p, r):
    # clue i: the day leaves remainder r[i] when divided by p[i]. Return (first, second).
    rem, mod, day, only = 0, 1, 0, 0
    for k in range(1, len(p) + 1):
        q, s = p[k - 1], r[k - 1]
        if only:
            if day % q != s:  # viz: check
                return -1, k
            continue
        g = gcd(mod, q)
        if (s - rem) % g:
            return -1, k
        step = q // g
        t = (s - rem) // g % step * pow(mod // g, -1, step) % step
        if step > N // mod:
            x = rem + mod * t
            if x < 1 or x > N:
                return -1, k
            day, only = x, k
            continue
        rem, mod = rem + mod * t, mod * step  # viz: merge
        left = (N - rem) // mod + 1 if rem else N // mod
        if left == 1:
            day, only = rem or mod, k
    if only:
        return only, day
    return 0, (N - rem) // mod + 1 if rem else N // mod


def main():
    data = sys.stdin.read().split()
    N = int(data[0])
    p = [int(x) for x in data[2::2]]
    r = [int(x) for x in data[3::2]]
    print(*casting_day(N, p, r))


main()
