import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, L, kind = A[1], A[2], A[3]
out = [str(q)]
for _ in range(q):
    op = rng.choice(["map", "filter", "first", "undef", "reduce"])
    if kind in ("map", "filter", "first", "undef"):
        op = kind
    size = rng.randint(0, L)
    if kind == "full":
        size = L
    hole = rng.choice([0.0, 0.2, 0.5, 1.0])
    if kind == "full":
        hole = 0.05
    items = []
    for i in range(size):
        if rng.random() < hole:
            items.append("_")
        else:
            items.append(str(rng.choice([0, 0, 1, 2, 3, rng.randint(0, 1000)])))
    head = f"reduce {rng.choice([0, 1, 1000, rng.randint(0, 1000)])}" if op == "reduce" else op
    out.append(" ".join([head, str(size)] + items))
print("\n".join(out))
