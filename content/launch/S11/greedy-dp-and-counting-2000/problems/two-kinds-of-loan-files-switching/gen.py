import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
big = 10**6


def make(count, p_lo, p_hi):
    return [rng.randint(p_lo, p_hi) for _ in range(count)]


if kind in ("rand", "tight", "loose", "zero", "costly"):
    s = 0 if kind == "zero" else rng.randint(1, 6)
    if kind == "costly":
        s = rng.randint(20, 40)
    hp, vp = make(n, 1, 5), make(m, 1, 5)
    total = sum(hp) + sum(vp)
    top = total + s * {"tight": 1, "loose": 6, "zero": 0, "costly": 2, "rand": 3}[kind]
    low = {"tight": total // 2, "loose": total, "zero": total // 2, "costly": total // 2, "rand": total // 3}[kind]
    home = [(p, rng.randint(max(1, low), max(1, top))) for p in hp]
    veh = [(p, rng.randint(max(1, low), max(1, top))) for p in vp]
else:
    # built from a hidden order with several change-overs, so that an answer exists
    s = rng.randint(1, 9) if n + m < 20 else rng.randint(1000, 10**6)
    hi = 5 if n + m < 20 else big
    if kind == "max":
        s = big
    seq = []
    left = [n, m]
    cur = rng.randint(0, 1)
    block = max(1, (n + m) // 6)
    while left[0] + left[1]:
        if not left[cur]:
            cur ^= 1
        take = min(left[cur], rng.randint(1, block))
        seq += [cur] * take
        left[cur] -= take
        cur ^= 1
    t, last, home, veh = 0, None, [], []
    for c in seq:
        p = hi if kind == "max" else rng.randint(1, hi)
        if last is not None and c != last:
            t += s
        t += p
        last = c
        d = t if kind in ("exact", "max") else t + rng.randint(0, hi)
        (home if c == 0 else veh).append((p, d))
    if kind == "broken":
        p, d = home[-1]
        home[-1] = (p, max(1, p - 1))
    rng.shuffle(home)
    rng.shuffle(veh)
print(n, m, s)
for p, d in home + veh:
    print(p, d)
