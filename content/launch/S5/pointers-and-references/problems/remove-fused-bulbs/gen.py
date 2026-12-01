# Args: seed t nmin nmax [mode]. Prints t light strings; each has n in nmin..nmax bulbs in a random order
# (head + next[]), colours in 1..100 and a fused colour v.
# Modes: random (default: colours from a few values, so v is common),
#        dense (about 80% of the bulbs have colour v), runs (v comes in long blocks, at the front and the end too),
#        allv (every bulb has colour v: the answer is EMPTY), front (the first few bulbs have colour v),
#        none (no bulb has colour v), mix (each string picks one of the other modes).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "dense", "runs", "allv", "front", "none"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    v = rng.randint(1, 100)
    others = [c for c in range(1, 101) if c != v]
    few = rng.sample(others, 3)
    # cols_in_order[k] is the colour of the k-th bulb along the string.
    if m == "dense":
        seq = [v if rng.random() < 0.8 else rng.choice(few) for _ in range(n)]
    elif m == "runs":
        seq, want = [], True
        while len(seq) < n:
            seq += [v if want else rng.choice(few)] * rng.randint(1, max(1, n // 4))
            want = not want
        seq = seq[:n]
        seq[-1] = v
    elif m == "allv":
        seq = [v] * n
    elif m == "front":
        k = rng.randint(1, n)
        seq = [v] * k + [rng.choice(few + [v]) for _ in range(n - k)]
    elif m == "none":
        seq = [rng.choice(few) for _ in range(n)]
    else:
        seq = [rng.choice(few + [v]) for _ in range(n)]
    order = list(range(1, n + 1))
    rng.shuffle(order)
    col = [0] * (n + 1)
    nxt = [0] * (n + 1)
    for k, b in enumerate(order):
        col[b] = seq[k]
        nxt[b] = order[k + 1] if k + 1 < n else 0
    out.append(f"{n} {order[0]} {v}")
    out.append(" ".join(map(str, col[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
