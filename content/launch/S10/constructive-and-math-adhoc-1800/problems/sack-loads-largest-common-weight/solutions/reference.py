import sys


def split_load(w, k, lo, hi):
    # Return (g, list of k weights), or None.
    best = 0
    d = 1
    while d * d <= w:
        if w % d == 0:
            for g in (d, w // d):
                low = (lo + g - 1) // g
                if g > best and low <= hi // g and k * low <= w // g <= k * (hi // g):
                    best = g  # viz: better
        d += 1
    if best == 0:
        return None
    share, extra = divmod(w // best, k)
    return best, [best * (share + (i < extra)) for i in range(k)]


def main():
    w, k, lo, hi = map(int, sys.stdin.read().split())
    res = split_load(w, k, lo, hi)
    if res is None:
        print(-1)
    else:
        print(res[0])
        print(*res[1])


main()
