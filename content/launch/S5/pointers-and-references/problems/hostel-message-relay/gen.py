# Args: seed n q kmax [mode]. Prints one test: n students with no forwarding loop, q queries (s, k).
# Modes: random (default: many short chains that merge), line (one chain through all n students),
#        edge (k is often the chain length L, L + 1 or L - 1, to test the null check and off-by-one).
# Room numbers are in 1..10^6 and may repeat.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, kmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
order = list(range(1, n + 1))
rng.shuffle(order)
nxt = [0] * (n + 1)
for p in range(1, n):
    a = order[p]
    if mode == "line":
        nxt[a] = order[p - 1]
    else:
        r = rng.random()
        if r < 0.15:
            nxt[a] = 0
        elif r < 0.75:
            nxt[a] = order[p - 1]
        else:
            nxt[a] = order[rng.randint(0, p - 1)]
# arrows always point to an earlier student in `order`, so there is no loop
val = [rng.randint(1, 10**6) for _ in range(n)]
length = [0] * (n + 1)
for a in order:  # earlier ones first, so length[nxt[a]] is ready
    length[a] = 1 + (length[nxt[a]] if nxt[a] else 0)
lines = []
for _ in range(q):
    s = rng.randint(1, n)
    L = length[s]
    if mode == "edge" or rng.random() < 0.3:
        k = rng.choice([L, L + 1, max(1, L - 1), 1, L + 2])
    else:
        k = rng.randint(1, kmax)
    k = max(1, min(k, kmax))
    lines.append(f"{s} {k}")
print(n, q)
print(" ".join(map(str, val)))
print(" ".join(map(str, nxt[1:])))
print("\n".join(lines))
