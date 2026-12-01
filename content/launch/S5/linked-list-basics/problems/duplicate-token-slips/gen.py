# Args: seed t nmin nmax [mode]. Prints t chains of slips; each has n in nmin..nmax slips stored in a
# random order (head + next[]), with tokens that never go down along the chain.
# Modes: random (default: runs of 1..4 equal tokens), runs (long runs, up to n / 3),
#        alldup (every slip has the same token), distinct (no two tokens equal),
#        small (tokens 1..120, where Java caches Integer objects), tailpair (the last two slips are equal).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

out = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    seq = []
    if mode == "alldup":
        seq = [rng.randint(128, 100000)] * n
    elif mode == "distinct":
        lo = rng.randint(128, 100000 - n) if n <= 99000 else 1
        seq = sorted(rng.sample(range(lo, 100001), n))
    else:
        top = 120 if mode == "small" else 100000
        longest = max(1, n // 3) if mode == "runs" else 4
        steps = max(1, n)
        v = rng.randint(1 if mode == "small" else 128, max(2, top // 2))
        while len(seq) < n:
            seq += [v] * rng.randint(1, longest)
            v = min(top, v + rng.randint(1, max(1, (top - v) // steps + 1)))
        seq = seq[:n]
        if mode == "tailpair" and n >= 2:
            seq[-1] = seq[-2]
    order = list(range(1, n + 1))
    rng.shuffle(order)
    tok = [0] * (n + 1)
    nxt = [0] * (n + 1)
    for k, b in enumerate(order):
        tok[b] = seq[k]
        nxt[b] = order[k + 1] if k + 1 < n else 0
    out.append(f"{n} {order[0]}")
    out.append(" ".join(map(str, tok[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
