# Args: seed t n maxv [mode]. Prints one test with t cases.
# n = 0 picks a random n in 1..8 for every case. Values are in 0..maxv (maxv <= 10^6).
# Modes: random (default),
#        long (long sessions that start early, each over several short ones: keeping by start fails),
#        touch (chains where a session starts exactly when the last one ends, plus a few overlaps),
#        middle (triples like 0 5, 4 7, 6 11: the short middle one clashes with two that fit together;
#                keeping the shortest first fails),
#        dup (many copies of the same few sessions), mixed (a bit of everything).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def rand(span):
    l = rng.randint(0, maxv - 1)
    return (l, rng.randint(l + 1, min(maxv, l + span)))


def case(n, kind):
    b = []
    if kind == "long":
        while len(b) < n:
            l = rng.randint(0, max(0, maxv - 10))
            r = rng.randint(l + 3, min(maxv, l + max(3, maxv // max(1, n // 6))))
            b.append((l, r))
            cur = l + 1
            for _ in range(rng.randint(2, 4)):
                if len(b) >= n or cur >= r:
                    break
                e = rng.randint(cur + 1, min(r + 1, maxv)) if cur + 1 <= min(r + 1, maxv) else None
                if e is None:
                    break
                b.append((cur, e))
                cur = e
    elif kind == "touch":
        cur = rng.randint(0, maxv // 2)
        while len(b) < n:
            ln = rng.randint(1, max(1, maxv // (2 * n) + 1))
            if cur + ln > maxv:
                cur = rng.randint(0, maxv // 2)
                continue
            b.append((cur, cur + ln))
            if rng.random() < 0.3 and len(b) < n:
                a = rng.randint(cur, cur + ln - 1)
                b.append((a, min(maxv, a + ln)))
            cur += ln
    elif kind == "middle":
        while len(b) < n:
            w = rng.randint(4, max(4, maxv // max(1, n)))
            base = rng.randint(0, max(0, maxv - 3 * w))
            a = (base, base + w)
            c = (base + w + rng.randint(0, 1), min(maxv, base + 2 * w + 1))
            if c[0] >= c[1]:
                continue
            m = (base + w - 1, min(maxv, base + w + 1 + rng.randint(0, 1)))
            if m[1] - m[0] >= min(a[1] - a[0], c[1] - c[0]):
                continue
            b.extend([a, m, c])
        b = b[:n]
    elif kind == "dup":
        few = [rand(rng.choice([2, 5, 20])) for _ in range(rng.randint(1, 3))]
        for _ in range(n):
            b.append(rng.choice(few))
    else:
        span = rng.choice([2, 10, max(2, maxv // 50), max(2, maxv // 5), maxv])
        for _ in range(n):
            b.append(rand(span))
    rng.shuffle(b)
    return b[:n]


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    kind = mode if mode != "mixed" else rng.choice(["random", "long", "touch", "middle", "dup"])
    b = case(n, kind)
    while not b:
        b = case(n, "random")
    lines.append(str(len(b)))
    for l, r in b:
        lines.append(f"{l} {r}")
print("\n".join(lines))
