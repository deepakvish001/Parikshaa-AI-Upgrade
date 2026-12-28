import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "same", "even") else rng.randint(1, n)
    abc = "a" if kind == "same" else "abcdefgh" if kind == "full" else rng.choice(["ab", "abc"])
    v = 5000 if kind == "full" else 12 if kind == "same" else rng.randint(1, 12)
    top = 12 if kind == "same" else 6 if kind == "full" else 4
    pieces = []
    seen = set()
    for _ in range(v * 5):
        p = "".join(rng.choice(abc) for _ in range(rng.randint(1, top)))
        if p not in seen and len(pieces) < v:
            seen.add(p)
            pieces.append(p)
    if kind in ("tie", "even"):
        unit = rng.randint(1, 3)
        scores = [-unit * len(p) if rng.random() < 0.8 else -unit for p in pieces]
        miss = -unit * rng.randint(1, 2)
    elif kind == "same":
        scores = [-7 * len(p) for p in pieces]
        miss = -40000
    elif kind == "miss":
        scores = [-rng.randint(1, 30) for p in pieces]
        miss = -rng.randint(1, 12)
    else:
        scores = [-rng.randint(0, 9000) - 1500 * len(p) for p in pieces]
        miss = -rng.randint(3000, 40000)
    name = "".join(rng.choice(abc) for _ in range(m))
    out += ["%d %d" % (len(pieces), miss), " ".join(pieces), " ".join(map(str, scores)), name]
print("\n".join(out))
