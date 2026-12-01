# Args: seed t nmin nmax [mode]. Prints t order books; each has n in nmin..nmax orders in a random
# order (head + next[]), amounts in 1..100000, and a k with 1 <= k <= n.
# Modes for k: random (default: a mix of 1, n, n - 1 and any k), first (k = n, the first order goes),
#        last (k = 1, the last order goes), inside (any k in 1..n). Add "+inorder" to keep the book as 1, 2, ..., n.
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
        m = rng.choice(["first", "last", "second", "inside", "inside"])
    if m == "first":
        k = n
    elif m == "last":
        k = 1
    elif m == "second":
        k = max(1, n - 1)
    else:
        k = rng.randint(1, n)
    out.append(f"{n} {order[0]} {k}")
    out.append(" ".join(map(str, val[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
