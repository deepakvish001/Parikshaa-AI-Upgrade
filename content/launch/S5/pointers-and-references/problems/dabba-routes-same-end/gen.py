# Args: seed t ntotal vmax [mode]. Prints t tests whose sizes add up to about ntotal.
# Each pool has no loop: every station points to 0 or to a station earlier in a random order,
# so the routes form trees whose roots are the last stations.
# Modes: random (default), samecode (every last station has the same area code, so values lie),
#        uneven (x and y are at very different depths), line (one long route; YES always).
# About half the tests pick y on the same tree as x (YES), the rest on another tree (NO) when possible.
import random
import sys

args = sys.stdin.readline().split()
seed, t, ntotal, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
base, extra = divmod(ntotal, t)
lines = [str(t)]
for tc in range(t):
    n = max(1, base + (1 if tc < extra else 0))
    order = list(range(1, n + 1))
    rng.shuffle(order)
    nxt = [0] * (n + 1)
    for p in range(1, n):
        a = order[p]
        if mode == "line":
            nxt[a] = order[p - 1]
        else:
            r = rng.random()
            if r < 0.08:
                nxt[a] = 0
            elif r < 0.7:
                nxt[a] = order[p - 1]
            else:
                nxt[a] = order[rng.randint(0, p - 1)]
    root = [0] * (n + 1)
    depth = [0] * (n + 1)
    for a in order:
        if nxt[a] == 0:
            root[a], depth[a] = a, 0
        else:
            root[a], depth[a] = root[nxt[a]], depth[nxt[a]] + 1
    val = [rng.randint(1, vmax) for _ in range(n + 1)]
    roots = sorted(set(root[1:]))
    if mode == "samecode":
        code = rng.randint(1, vmax)
        for r in roots:
            val[r] = code
    x = rng.randint(1, n)
    same = rng.random() < 0.5
    cand = [i for i in range(1, n + 1) if (root[i] == root[x]) == same]
    if not cand:
        cand = list(range(1, n + 1))
    if mode == "uneven":
        cand.sort(key=lambda i: abs(depth[i] - depth[x]), reverse=True)
        y = cand[rng.randint(0, max(0, min(len(cand), 5) - 1))]
    else:
        y = rng.choice(cand)
    lines.append(f"{n} {x} {y}")
    lines.append(" ".join(map(str, val[1:])))
    lines.append(" ".join(map(str, nxt[1:])))
print("\n".join(lines))
