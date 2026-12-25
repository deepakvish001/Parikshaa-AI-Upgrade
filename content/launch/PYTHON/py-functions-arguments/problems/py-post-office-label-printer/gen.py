import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
keys = ["city", "cod", "gate", "floor", "phone", "note", "pin", "wing"]
def word():
    return "".join(rng.choice("abcxyz019") for _ in range(rng.randint(1, 8)))
lines = [str(q)]
for _ in range(q):
    if kind == "bad" or (kind == "mix" and rng.random() < 0.25):
        lines.append(f"bad {word()} {word()}")
        continue
    m = rng.randint(0, 8)
    pool = keys
    if kind == "full": m = 8
    if kind == "extras": pool = keys[2:]; m = rng.randint(2, 6)
    if kind == "fixed": pool = keys[:2]; m = rng.randint(0, 2)
    ks = rng.sample(pool, min(m, len(pool)))
    lines.append(" ".join(["ok", word(), str(len(ks))] + [f"{k}={word()}" for k in ks]))
print("\n".join(lines))
