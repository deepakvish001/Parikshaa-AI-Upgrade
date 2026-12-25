import sys
from decimal import MAX_EMAX, MAX_PREC, MIN_EMIN, Context, Decimal

MOD = 998244353


def multiply(a, b):
    # Product of two polynomials mod MOD. The coefficients are packed into two huge
    # decimal numbers, and the C library behind `decimal` multiplies those very fast.
    width = len(str(max(a) * max(b) * min(len(a), len(b))))
    size = len(a) + len(b) - 1
    ctx = Context(prec=MAX_PREC, Emax=MAX_EMAX, Emin=MIN_EMIN)
    x = Decimal("".join([str(v).zfill(width) for v in reversed(a)]))
    y = Decimal("".join([str(v).zfill(width) for v in reversed(b)]))
    s = str(ctx.multiply(x, y)).zfill(width * size)
    return [int(s[i - width:i]) % MOD for i in range(len(s), 0, -width)]


def tune_starts(song, tune):
    # 0 is a smudged note. Return the starts (from 1) where the tune fits after adding one number.
    n, m = len(song), len(tune)
    flipped = tune[::-1]
    in_song = [int(x > 0) for x in song]
    in_tune = [int(x > 0) for x in flipped]
    both = multiply(in_song, in_tune)
    song_sum = multiply(song, in_tune)
    tune_sum = multiply(in_song, flipped)
    song_sq = multiply([x * x for x in song], in_tune)
    tune_sq = multiply(in_song, [x * x for x in flipped])
    cross = multiply(song, flipped)
    fits = []
    for s in range(n - m + 1):
        at = m - 1 + s
        k = both[at]
        total = song_sum[at] - tune_sum[at]
        squares = song_sq[at] - 2 * cross[at] + tune_sq[at]
        if total >= 0 and k * squares == total * total:
            fits.append(s + 1)
    return fits


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    fits = tune_starts(data[2:2 + n], data[2 + n:])
    print(len(fits))
    if fits:
        print(*fits)


main()
