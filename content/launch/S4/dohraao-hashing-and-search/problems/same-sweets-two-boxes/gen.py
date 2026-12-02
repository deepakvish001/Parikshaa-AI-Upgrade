# Args: seed n d maxv mode. Prints one test: "n m", then box A (n codes), then box B (m codes).
# Box A gets n codes drawn from d different codes in 1..maxv; box B is made from A by the mode.
# Size note: the statement allows n, m up to 5 * 10^4 and codes up to 10^9, but 10^5 codes of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 5 * 10^4 use maxv <= 10^6 (at most
# 8 bytes per code), and the tests with codes up to 10^9 use n up to 3.5 * 10^4.
# Modes:
#   same     - B is A shuffled (YES)
#   change   - B is A shuffled, then 1 sweet is replaced by a different code (maybe a new one)
#   move     - B uses exactly the same codes as A, but 1 copy of one code becomes a copy of another
#              code that is also in A (the sets are equal, the counts are not)
#   extra    - B is A shuffled plus 1 more sweet; the extra code is the largest code of A
#              (B is longer, and after sorting A is a prefix of B)
#   missing  - B is A shuffled without 1 sweet of the largest code (A is longer)
#   highlow  - B is A shuffled, but the counts differ for the smallest code and a large code;
#              the large code's sweets come first in A (catches "first difference found")
#   random   - B is drawn on its own from the same d codes
import random
import sys

args = sys.stdin.readline().split()
seed, n, d, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "same"
rng = random.Random(seed)

d = max(1, min(d, maxv, n))
codes = set()
while len(codes) < d:
    codes.add(rng.randint(1, maxv))
codes = list(codes)
a = [rng.choice(codes) for _ in range(n)]
for i, c in enumerate(codes[: min(d, n)]):
    a[i] = c  # every code appears at least once
rng.shuffle(a)
b = a[:]
rng.shuffle(b)

if mode == "change":
    k = rng.randrange(len(b))
    old = b[k]
    while True:
        new = rng.choice(codes) if rng.random() < 0.5 and d > 1 else rng.randint(1, maxv)
        if new != old:
            break
    b[k] = new
elif mode == "move":
    if d >= 2:
        k = rng.randrange(len(b))
        x = b[k]
        others = [c for c in codes if c != x]
        if b.count(x) >= 2:
            b[k] = rng.choice(others)
elif mode == "extra":
    b.append(max(a))
    if len(b) > 50000:
        b.pop(0)
elif mode == "missing":
    if len(b) >= 2:
        b.remove(max(b))
elif mode == "highlow":
    lo = min(codes)
    hi = max(codes)
    if lo != hi:
        # put a hi first in A, then remove 1 hi and 1 lo from B and add 2 other copies
        a.remove(hi)
        a.insert(0, hi)
        b.remove(hi)
        b.remove(lo) if lo in b else None
        mid = [c for c in codes if c not in (lo, hi)]
        fill = rng.choice(mid) if mid else hi
        b += [fill, fill] if mid else [hi, hi, hi][:1]
        rng.shuffle(b)
elif mode == "random":
    b = [rng.choice(codes) for _ in range(rng.randint(max(1, n - 2), n + 2))]
    b = b[:50000]
print(len(a), len(b))
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
