# Args: seed n q mode [straight]. Prints one rake: n q h, then next[1..n], then q orders l r.
# The sum of r over all orders is kept at most 2 * 10^6 (each r is capped at 2 * 10^6 // q).
# Modes: random (any l <= r under the cap), front (l = 1), long (l in 1..3, r as large as the cap allows),
#        tiny (l in 1..3, r = l + 0..2), single (l = r), whole (l = 1, r = min(n, cap)),
#        nest (each order lies one place inside the one before), twice (every order is given two times, then a
#        last one once), mix (each order picks one of random, front, long, tiny, single, whole).
# straight = 1 keeps the rake as 1, 2, ..., n; otherwise it is shuffled.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
straight = len(args) > 4 and args[4] == "1"
rng = random.Random(seed)
MODES = ["random", "front", "long", "tiny", "single", "whole"]
cap = max(1, min(n, 2000000 // q))

order = list(range(1, n + 1))
if not straight:
    rng.shuffle(order)
nxt = [0] * (n + 1)
for a, b in zip(order, order[1:]):
    nxt[a] = b
out = [f"{n} {q} {order[0]}", " ".join(map(str, nxt[1:]))]
prev = None
for i in range(q):
    m = rng.choice(MODES) if mode == "mix" else mode
    if m == "front":
        l, r = 1, rng.randint(1, cap)
    elif m == "long":
        r = cap
        l = rng.randint(1, min(3, r))
    elif m == "tiny":
        l = rng.randint(1, min(3, cap))
        r = min(cap, l + rng.randint(0, 2))
    elif m == "single":
        l = r = rng.randint(1, cap)
    elif m == "whole":
        l, r = 1, cap
    else:
        l, r = sorted((rng.randint(1, cap), rng.randint(1, cap)))
    if mode == "nest":
        d = i % (cap // 2)
        l, r = 1 + d, cap - d
    elif mode == "twice":
        if i % 2 == 1 and i < q - 1:
            l, r = prev
        prev = (l, r)
    out.append(f"{l} {r}")
print("\n".join(out))
