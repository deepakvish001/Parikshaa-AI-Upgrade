import sys
from math import exp, lgamma, log

import numpy as np

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


def binom(d, k, s):
    if k > d or (s >= 1.0 and k < d):
        return 0.0
    rest = (d - k) * log(1.0 - s) if k < d else 0.0
    return exp(lgamma(d + 1) - lgamma(k + 1) - lgamma(d - k + 1) + k * log(s) + rest)


def win_given_disputed(s, alpha, top):
    g = np.zeros(top + 1)
    k, fair, real = 1, 0.0, 0.0
    for d in range(1, top + 1):
        fair += 0.5 * binom(d - 1, k - 1, 0.5)
        real += s * binom(d - 1, k - 1, s)
        if 2 * fair > alpha:
            fair -= binom(d, k, 0.5)
            real -= binom(d, k, s)
            k += 1
        g[d] = real
    return g


def nearest_power(p, q, alpha, want, cap):
    """How near the power comes to want, for n from 1 to the answer or to cap."""
    r = min(1.0, p + q)
    g = win_given_disputed(min(1.0, p / (p + q)), alpha, cap)
    v = np.zeros(cap + 1)
    v[0] = 1.0
    near = 1.0
    for n in range(1, cap + 1):
        mid, side = n * r, 10 * (n * r * (1 - r)) ** 0.5 + 30
        lo, hi = max(1, int(mid - side)), min(n, int(mid + side))
        v[lo:hi + 1] = v[lo:hi + 1] * (1 - r) + v[lo - 1:hi] * r
        v[0] *= 1 - r
        power = float(v[lo:hi + 1] @ g[lo:hi + 1])
        near = min(near, abs(power - want))
        if power >= want:
            break
    return near


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "five values a case")
    p, q, want, cap = float(row[0]), float(row[1]), float(row[3]), int(row[4])
    need(0 <= q < p and p + q <= 1 + 1e-9, "q is below p and p + q at most 1")
    need(row[2] in ("0.1", "0.05", "0.01", "0.005", "0.001"), "alpha is one of the five values")
    need(0.5 <= want <= 0.99 and 1 <= cap <= 8000, "want from 0.5 to 0.99, cap from 1 to 8000")
    total += cap
    need(total <= 40000, "the sum of cap is at most 40000")
    need(nearest_power(p, q, float(row[2]), want, cap) >= 0.00001, "a power is too close to want")

need(AT == len(DATA), "extra lines at the end")
