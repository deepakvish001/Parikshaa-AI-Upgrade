import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
state = ["F"] * (n + 1)
nxt = {("a", "F"): "T", ("d", "T"): "C", ("c", "C"): "F", ("r", "F"): "X", ("r", "C"): "X", ("o", "X"): "C"}
print(n, q)
for _ in range(q):
    b = 1 if kind == "one" else rng.randint(1, n)
    good = [e for e in "adcro" if (e, state[b]) in nxt]
    if kind == "bad" or (kind == "mix" and rng.random() < 0.3):
        e = rng.choice("adcro")
    else:
        e = rng.choice(good)
    state[b] = nxt.get((e, state[b]), state[b])
    print(e, b)
