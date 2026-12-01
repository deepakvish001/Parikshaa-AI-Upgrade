# Args: seed t nmin nmax [mode]. Prints t route maps; each has n in nmin..nmax stops, a start h and
# next[1..n] in 0..n. The path from h visits L distinct stops; then it either ends at the depot (0)
# or jumps back to one of those L stops (a loop of length lambda after a tail of mu stops).
# Modes: random (default, half loops), loop (always a loop with a tail mu >= 1 when L >= 2),
#        line (never a loop), ring (a loop through h itself, mu = 0), self (the last stop points to itself),
#        oddline (no loop, L odd), bigloop (a loop, L = n). Stops off the path point anywhere in 0..n.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

out = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    m = mode
    if m == "random":
        m = rng.choice(["loop", "line", "ring", "self", "loop", "line"])
    L = n if m == "bigloop" else rng.randint(1, n)
    if m == "oddline" and L % 2 == 0:
        L = L - 1 if L > 1 else 1
    p = list(range(1, n + 1))
    rng.shuffle(p)
    path = p[:L]
    nxt = [0] * (n + 1)
    for j in range(L - 1):
        nxt[path[j]] = path[j + 1]
    last = path[L - 1]
    if m in ("line", "oddline"):
        nxt[last] = 0
    elif m == "ring":
        nxt[last] = path[0]
    elif m == "self":
        nxt[last] = last
    else:  # loop, bigloop
        nxt[last] = path[rng.randint(1, L - 1)] if L >= 2 else last
    for v in p[L:]:
        nxt[v] = rng.randint(0, n)
    out.append(f"{n} {path[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
