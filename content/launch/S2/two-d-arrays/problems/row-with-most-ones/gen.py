# Args: seed t maxn maxm [mode] [sizes]. Prints one test with t grids.
# sizes: random (default; n in 1..maxn, m in 1..maxm) or fixed (n = maxn, m = maxm).
# Each row is k zeros-then-ones; mode decides the counts k:
#   random (default): k anywhere in 0..m; tie: two or more rows share the biggest k (k >= 1);
#   zero: no 1 at all (answer -1); lastmax: only the last row has the biggest k;
#   full: every cell is 1; mix: each grid picks one of the modes above.
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn, maxm = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
sizes = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def counts_for(kind, n, m):
    if kind == "zero":
        return [0] * n
    if kind == "full":
        return [m] * n
    if kind == "tie" and n >= 2:
        top = rng.randint(1, m)
        ks = [rng.randint(0, top - 1) for _ in range(n)]
        for i in rng.sample(range(n), rng.randint(2, min(n, 4))):
            ks[i] = top
        return ks
    if kind == "lastmax" and n >= 1:
        top = rng.randint(1, m)
        return [rng.randint(0, top - 1) for _ in range(n - 1)] + [top]
    return [rng.randint(0, m) for _ in range(n)]


lines = [str(t)]
for _ in range(t):
    if sizes == "fixed":
        n, m = maxn, maxm
    else:
        n, m = rng.randint(1, maxn), rng.randint(1, maxm)
    kind = mode
    if mode == "mix":
        kind = rng.choice(["random", "random", "tie", "zero", "lastmax", "full"])
    lines.append(f"{n} {m}")
    for k in counts_for(kind, n, m):
        lines.append(" ".join(["0"] * (m - k) + ["1"] * k))
sys.stdout.write("\n".join(lines) + "\n")
