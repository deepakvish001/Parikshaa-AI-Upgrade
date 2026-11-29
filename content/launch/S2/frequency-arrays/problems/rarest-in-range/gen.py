# Args: seed n vlo vhi L R [mode]. Prints one test (n is the planned size; the printed n is exact).
# Values come from vlo..vhi; the shelf (range) is L..R.
# Modes: random (default), empty (no value inside L..R),
#        outside (every code inside L..R appears 2 or more times, a few codes outside appear once),
#        tie (2 to 4 codes inside share the smallest count, in mixed order; one code outside appears once),
#        full (every code from L to R appears at least once: no box in the range is 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, vlo, vhi, L, R = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def outside_value():
    while True:
        v = rng.randint(vlo, vhi)
        if v < L or v > R:
            return v


if mode == "empty":
    a = [outside_value() for _ in range(n)]
elif mode == "full":
    width = R - L + 1
    top = max(1, min(4, n // width))
    a = []
    for v in range(L, R + 1):
        a += [v] * rng.randint(1, top)
    while len(a) < n:
        a.append(rng.randint(L, R))
elif mode in ("outside", "tie"):
    m = min(R - L + 1, max(3, n // 8))
    vals = rng.sample(range(L, R + 1), m)
    a = []
    if mode == "outside":
        for v in vals:
            a += [v] * rng.randint(2, 5)
        fill = vals
        has_out = vlo < L or vhi > R
        for _ in range(rng.randint(1, 3) if has_out else 0):
            a.append(outside_value())
    else:
        c0 = rng.randint(1, 3)
        t = min(max(1, m - 1), rng.randint(2, 4))
        for v in vals[:t]:
            a += [v] * c0
        for v in vals[t:]:
            a += [v] * rng.randint(c0 + 1, c0 + 4)
        fill = vals[t:]
        if vlo < L or vhi > R:
            a.append(outside_value())
    while len(a) < n:
        a.append(rng.choice(fill if fill else vals))
else:
    a = [rng.randint(vlo, vhi) for _ in range(n)]
rng.shuffle(a)
a = a[:100000]
print(len(a), L, R)
print(" ".join(map(str, a)))
