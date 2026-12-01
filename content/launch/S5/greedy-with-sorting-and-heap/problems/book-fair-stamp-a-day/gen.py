# Args: seed t n maxd [mode]. Prints one test file with t fairs.
# n = 0 picks a random n in 1..8 per fair. Every day is in 1..maxd.
# Modes: random (default: any windows),
#        crowd (many short windows packed into few days: some stalls must be missed),
#        trap (long windows that open early plus one-day stalls inside them: visiting by opening day fails),
#        far (half the stalls open near day 1 and half near day maxd: walking day by day is too slow),
#        oneday (many stalls open for one day only, often the same day: stale stalls must be dropped),
#        same (every stall has the same window),
#        chain (n different one-day stalls: every stall gets its stamp).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxd = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def window(lo, hi, longest):
    s = rng.randint(lo, hi)
    e = min(maxd, s + rng.randint(0, longest))
    return s, e


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    st = []
    if mode == "crowd":
        span = max(1, n // 3)
        base = rng.randint(1, max(1, maxd - span - 3))
        for _ in range(n):
            st.append(window(base, base + span, 2))
    elif mode == "trap":
        while len(st) < n:
            base = rng.randint(1, max(1, maxd - 10))
            k = rng.randint(1, 3)
            for _ in range(k):
                if len(st) < n:
                    st.append((base, min(maxd, base + k + rng.randint(0, 1))))
            for j in range(k):
                if len(st) < n:
                    d = min(maxd, base + 1 + j)
                    st.append((d, d))
    elif mode == "far":
        for j in range(n):
            if j % 2 == 0:
                st.append(window(1, 5, 3))
            else:
                st.append(window(maxd - 5, maxd, 3))
    elif mode == "oneday":
        days = [rng.randint(1, maxd) for _ in range(max(1, n // 4))]
        for _ in range(n):
            d = rng.choice(days)
            st.append((d, d) if rng.random() < 0.8 else window(d, d, 2))
    elif mode == "same":
        s, e = window(1, maxd, max(1, n // 2))
        st = [(s, e)] * n
    elif mode == "chain":
        st = [(d, d) for d in rng.sample(range(1, maxd + 1), n)]
    else:
        longest = max(1, maxd // 4)
        st = [window(1, maxd, longest) for _ in range(n)]
    rng.shuffle(st)
    lines.append(str(n))
    for s, e in st:
        lines.append(f"{s} {e}")
print("\n".join(lines))
