import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
for case in range(t):
    if kind == "huge":
        d, m, q, ask = 20000, 3, 0, "PPPPPWB"
    elif kind == "long":
        d, m, ask = 150, 10, "PPPPWPPB" * 28
    elif kind == "middle":
        d, m = rng.randint(10, 40), rng.randint(3, 10)
        ask = "".join(rng.choice("PPPWB") for _ in range(60)) + "WB"
    else:
        d, m = rng.randint(1, 5), rng.randint(1, 4)
        ask = "".join(rng.choice("PPPWB") for _ in range(rng.randint(3, 10))) + "WB"
        if kind == "empty":
            ask = rng.choice(["W", "B", "WB", "PWB", "PPWB"])
    top = 9 if d > 1000 else 20
    stretch = [rng.choice([1, 2, 3, 4]) for _ in range(d)]
    out.append("%d %d %d" % (d, m, len(ask)))
    for c in ask:
        s = [rng.randint(-top, top) for _ in range(d)]
        if c != "P":
            out.append(c + " " + " ".join(map(str, s)))
            continue
        noise = 1 if d > 1000 else 6
        y = [a * b + rng.randint(-noise, noise) for a, b in zip(s, stretch)]
        spoil = rng.random()
        if spoil < (0.6 if kind == "empty" else 0.3):
            y = [-a for a in y] if spoil < 0.1 else [0] * d if spoil < 0.15 else [rng.randint(-top, top) for _ in range(d)]
        out.append("P " + " ".join(map(str, s)) + " " + " ".join(map(str, y)))
print("\n".join(out))
