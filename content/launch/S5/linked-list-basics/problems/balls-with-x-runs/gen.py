# Args: seed t nmin nmax [mode]. Prints t innings; each has n in nmin..nmax cards in a random order
# (head + next[]), runs in 0..6 and a value x in 0..6.
# Modes: random (default: runs from a cricket-like mix), allx (every ball has x runs),
#        none (no ball has x runs), sorted (the cards are already in order: card i is ball i),
#        reversed (card n is ball 1, card 1 is ball n), mix (each innings picks one of the other modes).
# The sum of n over all innings must stay at most 5 * 10^4.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "allx", "none", "sorted", "reversed"]
RUNS = [0, 0, 0, 1, 1, 1, 1, 2, 2, 3, 4, 4, 6]

out = [str(t)]
total = 0
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    total += n
    x = rng.choice(RUNS)
    if m == "allx":
        seq = [x] * n
    elif m == "none":
        seq = [rng.choice([r for r in range(7) if r != x]) for _ in range(n)]
    else:
        seq = [rng.choice(RUNS) for _ in range(n)]
    order = list(range(1, n + 1))
    if m == "reversed":
        order.reverse()
    elif m != "sorted":
        rng.shuffle(order)
    run = [0] * (n + 1)
    nxt = [0] * (n + 1)
    for k, c in enumerate(order):
        run[c] = seq[k]
        nxt[c] = order[k + 1] if k + 1 < n else 0
    out.append(f"{n} {order[0]} {x}")
    out.append(" ".join(map(str, run[1:])))
    out.append(" ".join(map(str, nxt[1:])))
assert total <= 50000, total
print("\n".join(out))
