# Args: seed n1 n2 n3 q vmode V [pmode]. Prints one test: "n1 n2 n3 q", the 3 heats' times, then q lines "p1 p2 p3 k".
# Size note: the stated limits are n1, n2, n3, q <= 10^5 and times up to 10^9. 3 * 10^5 times of 10 digits plus
# 10^5 plans do not fit in 1 test under 900 KB, so the tests that reach n1 = n2 = n3 = 10^5 use 1-digit times
# (V <= 9) and fewer plans, the test that reaches q = 10^5 uses heats of at most 3 runners, and the large tests for
# the slow idea use times below 10^4 (5 bytes each) with about 2 * 10^4 plans.
# vmode (how the 3 lists are filled; every list is sorted at the end):
#   rand   - every time random in 1..V
#   dup    - times from only 3 values near V / 2: ties everywhere, also across heats
#   apart  - heat 1 below heat 2 below heat 3 (ranges 1..V, V+1..2V, 2V+1..3V)
#   back   - heat 3 below heat 2 below heat 1
#   weave  - heat h gets times that leave remainder h - 1 when divided by 3
#   same   - every time equal to V
#   steps  - long runs of equal times
# pmode (how the plans are chosen):
#   rand   - random p1, p2, p3 (each 0 with chance 1/6, not all 0) and a random k
#   full   - p = n for every heat, random k
#   kone   - random p, k = 1
#   klast  - random p, k = p1 + p2 + p3
#   lone   - 2 of the 3 p are 0
#   big    - every p at least half its heat, k in the upper half
#   cut    - random p, k = p1, p1 + 1, p1 + p2 or p1 + p2 + 1 (kept in range): the place where the answer
#            passes from one heat to the next when the heats do not overlap
#   mid    - random p, k = (p1 + p2 + p3 + 1) / 2
import random
import sys

args = sys.stdin.readline().split()
seed, n1, n2, n3, q = (int(x) for x in args[:5])
vmode = args[5] if len(args) > 5 else "rand"
V = int(args[6]) if len(args) > 6 else 10**9
pmode = args[7] if len(args) > 7 else "rand"
rng = random.Random(seed)
ns = [n1, n2, n3]


def fill(cnt, lo, hi):
    return sorted(rng.randint(lo, hi) for _ in range(cnt))


if vmode == "rand":
    L = [fill(c, 1, V) for c in ns]
elif vmode == "dup":
    mid = max(2, V // 2)
    L = [sorted(rng.choice([mid - 1, mid, mid + 1]) for _ in range(c)) for c in ns]
elif vmode == "apart":
    L = [fill(ns[h], h * V + 1, (h + 1) * V) for h in range(3)]
elif vmode == "back":
    L = [fill(ns[h], (2 - h) * V + 1, (3 - h) * V) for h in range(3)]
elif vmode == "weave":
    L = [sorted(3 * rng.randint(0, max(0, (V - 1 - h) // 3)) + h + 1 for _ in range(ns[h])) for h in range(3)]
elif vmode == "same":
    L = [[V] * c for c in ns]
elif vmode == "steps":
    def runs(cnt):
        out, v = [], rng.randint(1, max(1, V // 10))
        while len(out) < cnt:
            out.extend([v] * rng.randint(1, max(1, cnt // 5)))
            v = min(V, v + rng.randint(0, max(1, V // 10)))
        return sorted(out[:cnt])
    L = [runs(c) for c in ns]
else:
    raise SystemExit("unknown vmode " + vmode)

lines = []
for _ in range(q):
    if pmode == "full":
        p = ns[:]
    elif pmode == "big":
        p = [rng.randint((c + 1) // 2, c) for c in ns]
    elif pmode == "lone":
        h = rng.randint(0, 2)
        p = [0, 0, 0]
        p[h] = rng.randint(1, ns[h])
    else:
        while True:
            p = [0 if rng.randint(1, 6) == 1 else rng.randint(1, c) for c in ns]
            if sum(p) > 0:
                break
    s = sum(p)
    if pmode == "kone":
        k = 1
    elif pmode == "klast":
        k = s
    elif pmode == "cut":
        k = max(1, min(s, rng.choice([p[0], p[0] + 1, p[0] + p[1], p[0] + p[1] + 1])))
    elif pmode == "mid":
        k = (s + 1) // 2
    elif pmode == "big":
        k = rng.randint((s + 1) // 2, s)
    else:
        k = rng.randint(1, s)
    lines.append(f"{p[0]} {p[1]} {p[2]} {k}")

sys.stdout.write(f"{n1} {n2} {n3} {q}\n" + "\n".join(" ".join(map(str, x)) for x in L) + "\n"
                 + "\n".join(lines) + "\n")
