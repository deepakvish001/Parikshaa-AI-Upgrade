import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "even")
    a = s if big else rng.randint(1, s)
    b = q if big else rng.randint(max(1, q // 3), q)
    alpha = rng.choice(["0.01", "0.02", "0.05", "0.1"])
    mood = rng.choice(["up", "down", "one", "same"]) if kind != "even" else "even"
    old = [1 if rng.random() < 0.6 else 0 for _ in range(b)]
    lose, win = {"up": (0.05, 0.5), "down": (0.4, 0.2), "one": (0.05, 0.4), "same": (0.2, 0.3), "even": (0.5, 0.75)}[mood]
    if kind == "full":
        lose, win = lose / 4 + 0.1, win / 4 + 0.1
    tags = [[1 if rng.random() < (0.9 if kind == "even" else 0.35) else 0 for _ in range(b)] for _ in range(a)]
    if kind == "copy":
        for i in range(1, a, 2):
            tags[i] = tags[i - 1][:]
    if kind == "empty":
        tags[rng.randrange(a)] = [0] * b
    new = []
    for j in range(b):
        hurt = 0.85 if mood == "one" and tags[0][j] and not big else lose
        new.append((0 if rng.random() < hurt else 1) if old[j] else (1 if rng.random() < win else 0))
    out.append("%d %d %s" % (a, b, alpha))
    out += [" ".join(map(str, r)) for r in [old, new] + tags]
print("\n".join(out))
