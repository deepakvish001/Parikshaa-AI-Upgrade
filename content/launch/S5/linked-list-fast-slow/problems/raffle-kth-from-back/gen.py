# Args: seed t nmin nmax [mode]. Prints t raffle lines; each has n in nmin..nmax people in a random
# order (head + next[]), ticket numbers in 1..100000, and a k.
# Modes for k: random (default: a mix of 1, n, n + 1, any k in 1..n and any k up to 10^5),
#        inside (k in 1..n), full (k = n, the person at the front), over (k > n, the answer is none),
#        one (k = 1, the last person). Add "+inorder" to keep the line as 1, 2, ..., n.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
inorder = mode.endswith("+inorder")
mode = mode.replace("+inorder", "")
rng = random.Random(seed)

out = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    order = list(range(1, n + 1))
    if not inorder:
        rng.shuffle(order)
    val = [0] + [rng.randint(1, 100000) for _ in range(n)]
    nxt = [0] * (n + 1)
    for j, b in enumerate(order):
        nxt[b] = order[j + 1] if j + 1 < n else 0
    m = mode
    if m == "random":
        m = rng.choice(["one", "full", "over1", "inside", "inside", "far"])
    if m == "one":
        k = 1
    elif m == "full":
        k = n
    elif m == "over1":
        k = n + 1
    elif m == "over":
        k = rng.randint(n + 1, min(100000, 2 * n + 5))
    elif m == "far":
        k = rng.randint(1, 100000)
    else:
        k = rng.randint(1, n)
    out.append(f"{n} {order[0]} {k}")
    out.append(" ".join(map(str, val[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
