import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, r, kind = A[1], A[2], A[3]
choices = []
clashes = []
if kind == "random":
    k = max(2, n + rng.randrange(3))
    choices = [rng.sample(range(k), 2) for _ in range(n)]
    for _ in range(r):
        clashes.append(rng.sample(range(k), 2))
elif kind in ("planted", "crowd"):
    k = 2 * n
    secret = rng.sample(range(k), n)
    used = set(secret)
    hot = rng.sample(range(k), max(2, n // 6))
    for i in range(n):
        other = secret[i]
        while other == secret[i]:
            if kind == "crowd":
                other = hot[0] if rng.random() < 0.9 else rng.randrange(k)
            else:
                other = rng.choice(hot) if rng.random() < 0.5 else rng.randrange(k)
        pair = [secret[i], other]
        rng.shuffle(pair)
        choices.append(pair)
    while len(clashes) < r:
        c, d = rng.sample(range(k), 2)
        if rng.random() < 0.5:
            c = rng.choice(hot)
        if c == d or (c in used and d in used):
            continue
        clashes.append((c, d))
elif kind == "star":
    # everyone wants pagdi 1 first; only one can have it
    k = n + 1
    choices = [[0, i + 1] for i in range(n)]
    clashes = [(0, rng.randrange(1, k)) for _ in range(min(r, n - 1))]
elif kind == "ring":
    k = max(2, n)
    choices = [[i, (i + 1) % k] for i in range(n)]
    for _ in range(r):
        clashes.append(rng.sample(range(k), 2))
else:
    # a chain leaves exactly one pagdi unused, so clashes must all share it
    k = n + 1
    choices = [[i, i + 1] for i in range(n)]
    gap = rng.randrange(k)
    if kind == "chain-bad" and k >= 4:
        a, b, c, d = rng.sample(range(k), 4)
        clashes = [(a, b), (c, d)]
    while len(clashes) < r and kind == "chain-good":
        other = rng.randrange(k)
        if other != gap:
            clashes.append((gap, other))
    clashes = clashes[:r]
name = list(range(1, k + 1))
rng.shuffle(name)
order = list(range(n))
rng.shuffle(order)
print(n, k, len(clashes))
for i in order:
    print(name[choices[i][0]], name[choices[i][1]])
for c, d in clashes:
    print(name[c], name[d])
