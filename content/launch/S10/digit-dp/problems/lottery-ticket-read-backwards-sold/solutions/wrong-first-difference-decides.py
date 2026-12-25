import sys


MOD = 1000000007


def count_both_ways(lo, hi):
    # lo and hi are strings of the same length. Return the count modulo MOD.
    w = len(lo)
    # (equal to lo so far, equal to hi so far, backwards vs lo, backwards vs hi)
    ways = {(True, True, 0, 0): 1}
    for i in range(w):
        low, high = int(lo[i]), int(hi[i])
        mirror_low, mirror_high = int(lo[w - 1 - i]), int(hi[w - 1 - i])
        nxt = {}
        for (tl, th, a, b), v in ways.items():
            for d in range(low if tl else 0, (high if th else 9) + 1):
                na = a if a != 0 or d == mirror_low else (1 if d > mirror_low else -1)
                nb = b if b != 0 or d == mirror_high else (1 if d > mirror_high else -1)
                key = (tl and d == low, th and d == high, na, nb)
                nxt[key] = (nxt.get(key, 0) + v) % MOD
        ways = nxt  # viz: place
    return sum(v for (tl, th, a, b), v in ways.items() if a >= 0 and b <= 0) % MOD


def main():
    lo, hi = sys.stdin.read().split()
    print(count_both_ways(lo, hi))


main()
