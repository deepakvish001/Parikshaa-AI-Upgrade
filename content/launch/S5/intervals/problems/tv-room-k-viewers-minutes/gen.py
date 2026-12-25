# Args: seed t n k maxv [mode]. Prints one test with t evenings.
# n = 0 picks a random n in 1..8 for every evening; k = 0 picks a random k in 1..n. Values are in 0..maxv.
# Modes: random (default),
#        touch (many students leave exactly when others arrive: leaves must count before arrivals),
#        exactk (groups where exactly k students overlap for a while: "at least k" must include k),
#        dup (copies of a few sessions), wide (long sessions over most of the range),
#        bursts (groups of k or k+1 students in separate time slots, with quiet minutes between them:
#                only the crowded pieces count, not the time from the first crowd to the last).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxv = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def rand(span):
    l = rng.randint(0, maxv - 1)
    return (l, rng.randint(l + 1, min(maxv, l + span)))


def evening(n, k):
    v = []
    if mode == "touch":
        pts = sorted(rng.sample(range(0, maxv + 1), min(maxv + 1, max(2, n // 2 + 2))))
        while len(v) < n:
            i = rng.randrange(len(pts) - 1)
            j = rng.randint(i + 1, min(len(pts) - 1, i + 3))
            v.append((pts[i], pts[j]))
    elif mode == "exactk":
        while len(v) < n:
            g = min(k, n - len(v))
            a = rng.randint(0, maxv - 2)
            b = rng.randint(a + 1, min(maxv, a + max(1, maxv // 10)))
            for _ in range(g):
                l = rng.randint(max(0, a - 3), a)
                r = rng.randint(b, min(maxv, b + 3))
                v.append((l, r))
    elif mode == "bursts":
        groups = max(1, n // (k + 1))
        slot = max(3, maxv // groups)
        for i in range(groups):
            base = (i * slot) % max(1, maxv - slot)
            a = base + rng.randint(0, slot // 3)
            b = a + rng.randint(1, max(1, slot // 3))
            v.extend([(a, min(maxv, b))] * (k + rng.randint(0, 1)))
        while len(v) < n:
            v.append((0, 1))
    elif mode == "dup":
        few = [rand(rng.choice([1, 5, max(1, maxv // 4)])) for _ in range(rng.randint(1, 3))]
        v = [rng.choice(few) for _ in range(n)]
    elif mode == "wide":
        for _ in range(n):
            l = rng.randint(0, maxv // 4)
            v.append((l, rng.randint(max(l + 1, maxv // 2), maxv)))
    else:
        span = rng.choice([1, 5, max(1, maxv // 20), max(1, maxv // 3), maxv])
        v = [rand(span) for _ in range(n)]
    rng.shuffle(v)
    return v[:n]


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    k = k0 if 0 < k0 <= n else rng.randint(1, n)
    v = evening(n, k)
    lines.append(f"{len(v)} {k}")
    for l, r in v:
        lines.append(f"{l} {r}")
print("\n".join(lines))
