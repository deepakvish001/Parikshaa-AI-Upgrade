# Args: seed n k wmax [mode]. Prints one test: n vans, k trains (disjoint chains), loads in 1..wmax.
# Modes: random (default: some vans are spare), all (every van is on a train),
#        heavy (every load is in wmax - 1000 .. wmax, so sums pass 2^31 quickly),
#        singles (every train has one van).
# Spare vans point to 0 or into a train (never making a train longer or loop).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, wmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
k = max(1, min(k, n))
ids = list(range(1, n + 1))
rng.shuffle(ids)
if mode == "singles":
    used = k
elif mode == "all":
    used = n
else:
    used = rng.randint(k, n)
pool = ids[:used]
spare = ids[used:]
# cut pool into k non-empty trains
cuts = sorted(rng.sample(range(1, used), k - 1)) if k > 1 else []
trains = []
prev = 0
for c in cuts + [used]:
    trains.append(pool[prev:c])
    prev = c
nxt = [0] * (n + 1)
for tr in trains:
    for a, b in zip(tr, tr[1:]):
        nxt[a] = b
for s in spare:
    nxt[s] = 0 if rng.random() < 0.4 else rng.choice(pool)
if mode == "heavy":
    w = [rng.randint(max(1, wmax - 1000), wmax) for _ in range(n)]
else:
    w = [rng.randint(1, wmax) for _ in range(n)]
heads = [tr[0] for tr in trains]
rng.shuffle(heads)
print(n, k)
print(" ".join(map(str, w)))
print(" ".join(map(str, nxt[1:])))
print(" ".join(map(str, heads)))
