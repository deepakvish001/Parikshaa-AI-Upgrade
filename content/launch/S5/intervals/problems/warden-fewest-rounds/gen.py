# Args: seed t n maxv [mode]. Prints one test with t cases.
# n = 0 picks a random n in 1..8 for every case. Values are in 1..maxv.
# Modes: random (default),
#        chain (stays where each one starts exactly at the end of the one before: closed ends share a minute),
#        long (long early stays with short stays inside them: sorting by start fails),
#        points (many stays of one minute, l = r),
#        apart (stays with gaps: every stay needs its own round), mixed (a bit of everything).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def case(n, kind):
    st = []
    if kind == "chain":
        cur = rng.randint(1, max(1, maxv // 2))
        while len(st) < n:
            ln = rng.randint(0, max(1, maxv // (2 * n)))
            if cur + ln > maxv:
                cur = rng.randint(1, max(1, maxv // 2))
                continue
            st.append((cur, cur + ln))
            cur += ln if rng.random() < 0.8 else ln + 1
    elif kind == "long":
        while len(st) < n:
            l = rng.randint(1, max(1, maxv // 3))
            r = rng.randint(max(l, maxv // 2), maxv)
            st.append((l, r))
            for _ in range(rng.randint(1, 3)):
                if len(st) >= n:
                    break
                a = rng.randint(l, r)
                b = rng.randint(a, min(r, a + max(1, maxv // 20)))
                st.append((a, b))
    elif kind == "points":
        for _ in range(n):
            x = rng.randint(1, maxv)
            st.append((x, x) if rng.random() < 0.7 else (x, min(maxv, x + rng.randint(0, 3))))
    elif kind == "apart":
        k = min(2 * n, maxv)
        cuts = sorted(rng.sample(range(1, maxv + 1), k))
        for i in range(0, k - 1, 2):
            st.append((cuts[i], cuts[i + 1]))
        while len(st) < n:
            x = rng.randint(1, maxv)
            st.append((x, x))
    else:
        span = rng.choice([0, 3, 10, max(1, maxv // 10), maxv])
        for _ in range(n):
            l = rng.randint(1, maxv)
            st.append((l, min(maxv, l + rng.randint(0, span))))
    rng.shuffle(st)
    return st[:n]


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    kind = mode if mode != "mixed" else rng.choice(["random", "chain", "long", "points", "apart"])
    st = case(n, kind)
    lines.append(str(len(st)))
    for l, r in st:
        lines.append(f"{l} {r}")
print("\n".join(lines))
