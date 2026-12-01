# Args: seed t nmin nmax [mode]. Prints t rosters; each has n in nmin..nmax guards in a random order
# (head + next[]), badge numbers in 1..100000 and a number of weeks k.
# Modes: random (default: k anywhere in 0..10^18), small (k in 0..3n), multiple (k is a multiple of n),
#        zero (k = 0), huge (k close to 10^18), short (k in 1..n - 1, never a full turn).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
TOP = 10**18

out = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    if mode == "small":
        k = rng.randint(0, 3 * n)
    elif mode == "multiple":
        k = n * rng.randint(0, TOP // n)
    elif mode == "zero":
        k = 0
    elif mode == "huge":
        k = TOP - rng.randint(0, 1000)
    elif mode == "short":
        k = rng.randint(1, n - 1) if n > 1 else rng.randint(0, 5)
    else:
        k = rng.randint(0, TOP)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    badge = [0] + [rng.randint(1, 100000) for _ in range(n)]
    nxt = [0] * (n + 1)
    for j, b in enumerate(order):
        nxt[b] = order[j + 1] if j + 1 < n else 0
    out.append(f"{n} {order[0]} {k}")
    out.append(" ".join(map(str, badge[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
