# Args: seed c q mode [keys]. Prints one test: capacity c and q operations.
# Keys are in 1..keys (default 2c + 5, at most 10^5); values in 1..10^4; class 1 or 2.
# Modes:
#   random - half gets, half puts, random classes
#   churn  - fill the counter, then mostly new keys (every put evicts) with some gets
#   flip   - few keys, puts often change the class of a tray already on the counter
#   festive- only class 2 (no regular trays, so class 2 is evicted)
#   hot    - a few "hot" keys are asked for again and again between new puts
import random
import sys

args = sys.stdin.readline().split()
seed, c, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
keys = int(args[4]) if len(args) > 4 else min(10**5, 2 * c + 5)
rng = random.Random(seed)
ops = []


def put(k, cls=None):
    if cls is None:
        cls = rng.randint(1, 2)
    ops.append(f"put {k} {rng.randint(1, 10**4)} {cls}")


if mode == "churn":
    nextkey = 1
    for _ in range(min(c, q)):
        put(nextkey, 1 if rng.random() < 0.3 else 2)
        nextkey += 1
    while len(ops) < q:
        r = rng.random()
        if r < 0.15:
            ops.append(f"get {rng.randint(max(1, nextkey - 2 * c), nextkey - 1)}")
        else:
            put(nextkey, 1 if rng.random() < 0.3 else 2)
            nextkey = nextkey % 10**5 + 1
elif mode == "hot":
    hot = rng.sample(range(1, keys + 1), min(keys, max(1, c // 2)))
    for k in hot:
        if len(ops) < q:
            put(k)
    while len(ops) < q:
        r = rng.random()
        if r < 0.45:
            ops.append(f"get {rng.choice(hot)}")
        elif r < 0.55:
            ops.append(f"get {rng.randint(1, keys)}")
        else:
            put(rng.randint(1, keys))
else:
    while len(ops) < q:
        k = rng.randint(1, keys)
        if rng.random() < 0.45:
            ops.append(f"get {k}")
        elif mode == "festive":
            put(k, 2)
        else:
            put(k)
print(c, q)
print("\n".join(ops))
