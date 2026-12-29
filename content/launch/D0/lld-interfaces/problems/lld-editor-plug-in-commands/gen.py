import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
tags = ["ab", "x1", "zed", "bold"]
kinds = ["append", "cut", "reverse", "stamp"]
rows, have = [], set()
while len(rows) < q - 3:
    x = rng.random()
    if x < 0.03:
        rows.append("new")
        have = set()
    elif x < 0.22:
        k = "stamp" if kind == "stamp" and rng.random() < 0.5 else rng.choice(kinds)
        rows.append("plug " + k)
        have.add(k)
    elif x < 0.3:
        t = rng.choice(tags + ["stamp"])
        rows.append("tag " + t)
        have.add(t)
    elif x < 0.37:
        t = rng.choice(tags + kinds)
        rows.append("unplug " + t)
        have.discard(t)
    elif x < 0.72:
        k = rng.randint(1, 5 if kind == "long" else 3)
        steps = []
        for _ in range(k):
            pool = sorted(have) if have and rng.random() < 0.85 else tags + kinds
            steps.append(rng.choice(pool) + " " + "".join(rng.choice("ab1") for _ in range(rng.randint(1, 2))))
        rows.append(f"run {k} " + " ".join(steps))
    else:
        rows.append(rng.choice(["text", "text", "names", "unknown", "unknown"]))
rows += ["text", "names", "unknown"]
print(len(rows))
print("\n".join(rows))
