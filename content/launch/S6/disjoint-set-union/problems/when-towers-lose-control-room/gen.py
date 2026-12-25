import random
import sys

# Other kinds: "bridge" puts many towers behind a few gates. "ring" is one cycle. "island" has a part
# never joined to tower 1, with self and double cables. "nofall" has d = 0.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, d, kind = A[1], A[2], A[3], A[4]
if kind in ("bridge", "ring", "island", "nofall"):
    pairs, falls = [], []
    if kind == "bridge":
        # towers hang behind a few gate towers; a fall of a gate cuts all behind it
        gates = list(range(2, 12))
        pairs = [(1, g) for g in gates]
        pairs += [(rng.choice(gates), t) for t in range(12, n + 1)]
        rest = rng.sample(range(12, n + 1), min(n - 11, d) // 2)
        falls = rest[:]
        for g in gates:
            falls.insert(rng.randrange(len(falls) // 2, len(falls) + 1), g)
    elif kind == "ring":
        # two ways round, so only the second fall cuts off a whole arc
        pairs = [(i, i % n + 1) for i in range(1, n + 1)]
        falls = rng.sample(range(2, n + 1), min(d, n - 1))
    elif kind == "island":
        # half of the towers never reach tower 1; extra self and double cables
        half = n // 2
        pairs = [(rng.randint(1, i - 1), i) for i in range(2, half + 1)]
        pairs += [(i, i + 1) for i in range(half + 1, n)]
        pairs += [(t, t) for t in rng.sample(range(1, n + 1), 20)]
        pairs += pairs[:20]
        falls = rng.sample(range(2, n + 1), min(d, n - 1))
    else:
        pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
    d = len(falls)
    print(n, len(pairs), d)
    for a, b in pairs:
        print(a, b)
    if d:
        print(*falls)
    sys.exit()

if kind == "chain":
    m = n - 1
    d = min(d, n - 1)
    pairs = [(i, i + 1) for i in range(1, n)]
    falls = list(range(n, n - d, -1))
else:
    d = min(d, n - 1)
    if kind == "tree":
        m = n - 1
        pairs = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    else:
        pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
    falls = rng.sample(range(2, n + 1), d)
print(n, m, d)
for a, b in pairs:
    print(a, b)
if d:
    print(*falls)
