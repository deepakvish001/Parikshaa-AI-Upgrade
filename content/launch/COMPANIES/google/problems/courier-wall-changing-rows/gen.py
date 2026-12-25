import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

maxh, maxw, maxq, kind = A[1], A[2], A[3], A[4]
h, w, q = rng.randint(1, maxh), rng.randint(1, maxw), rng.randint(1, maxq)
if kind in ("big", "long", "updates", "jams"):
    h, w, q = maxh, maxw, maxq
jamrate = {"random": 0.12, "many": 0.4, "clean": 0.0, "big": 0.00005, "long": 0.0, "updates": 0.001, "jams": 0.05, "sides": 0.05}[kind]
letters = "LR" if kind == "sides" else "LDR"
def row():
    return "".join("X" if rng.random() < jamrate else rng.choice(letters) for _ in range(w))
print(h, w, q)
for _ in range(h):
    print(row())
for k in range(q):
    change = rng.random() < (0.5 if kind in ("updates", "jams") else 0.3)
    if kind == "long":
        change = k % 1000 == 500
    if change and k < q - 1:
        print(1, rng.randint(1, h), row())
        continue
    l, r = rng.randint(1, h), rng.randint(1, h)
    l, r = min(l, r), max(l, r)
    if kind == "long":
        l, r = rng.randint(1, min(h, 3)), h - rng.randint(0, min(h - 3, 2) if h > 3 else 0)
    print(2, l, r, rng.randint(1, w))
