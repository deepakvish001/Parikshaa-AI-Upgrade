# Args: seed n maxx mode. Prints one test: n reports [l, r) with 0 <= l < r <= maxx, in report order.
# Modes:
#   random  any reports
#   apart   short reports far apart, mostly in falling order (many separate stretches)
#   touch   reports that start exactly where an earlier one ended, or end where one started
#   bridge  many short reports first, then long ones that swallow many stretches at once
#   inside  a few long reports, then many reports inside them (nothing changes)
#   mix     a blend of the above, chosen per report
#   comb    many separate stretches first, then reports that run from the exact end of one stretch to the
#           exact start of one a few places further (several stretches join at once, touching on both sides)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxx = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
out = []


def short_one():
    l = rng.randint(0, maxx - 1)
    return l, min(maxx, l + rng.randint(1, max(1, maxx // max(1, 4 * n))))


def any_one():
    l = rng.randint(0, maxx - 1)
    return l, rng.randint(l + 1, min(maxx, l + max(1, maxx // 8)))


if mode == "comb":
    m0 = n * 3 // 4
    gap = maxx // m0
    out = [(i * gap, i * gap + gap // 2) for i in range(m0)]
    rng.shuffle(out)
    at = 0
    while len(out) < n:
        j = at + rng.randint(2, 6)
        if j >= m0:
            at = rng.randint(0, 5)
            continue
        out.append((at * gap + gap // 2, j * gap))
        at = j + 1
for k in range(n if mode != "comb" else 0):
    m = mode
    if mode == "mix":
        m = rng.choice(["random", "touch", "bridge", "inside", "apart"])
    if m == "apart":
        gap = max(2, maxx // max(1, 2 * n))
        base = (n - 1 - k) * gap if mode == "apart" else rng.randint(0, maxx - 1)
        l = min(maxx - 1, base)
        out.append((l, min(maxx, l + max(1, gap // 2))))
    elif m == "touch" and out:
        a, b = rng.choice(out)
        if rng.random() < 0.5 and b < maxx:
            out.append((b, rng.randint(b + 1, min(maxx, b + max(1, maxx // 50)))))
        elif a > 0:
            out.append((rng.randint(max(0, a - max(1, maxx // 50)), a - 1), a))
        else:
            out.append(short_one())
    elif m == "bridge":
        if k < n * 3 // 4 or mode == "mix":
            out.append(short_one() if mode == "bridge" else any_one())
        else:
            l = rng.randint(0, maxx // 2)
            out.append((l, rng.randint(l + 1, maxx)))
    elif m == "inside":
        if k < 3:
            l = rng.randint(0, maxx // 3)
            out.append((l, rng.randint(maxx * 2 // 3, maxx)))
        else:
            a, b = rng.choice(out[:3])
            l = rng.randint(a, b - 1)
            out.append((l, rng.randint(l + 1, b)))
    else:
        out.append(any_one())
print(n)
print("\n".join(f"{l} {r}" for l, r in out))
