import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
big = 10**9
ops = []
def push(v=None):
    ops.append(f"push {v if v is not None else rng.randint(1, big)}")
if kind == "mix":
    for _ in range(q):
        if rng.random() < 0.4: push(rng.randint(1, 9))
        else: ops.append(rng.choice(["pop", "top", "empty"]))
elif kind == "pushy":
    for _ in range(q):
        if rng.random() < 0.65: push()
        else: ops.append(rng.choice(["pop", "top"]))
elif kind == "poppy":
    for _ in range(q):
        if rng.random() < 0.3: push(rng.randint(1, 3))
        else: ops.append(rng.choice(["pop", "pop", "empty", "top"]))
elif kind == "fill_drain":
    n = q // 2
    for _ in range(n): push()
    for i in range(q - n): ops.append("top" if i % 2 else "pop")
elif kind == "looks":
    n = q // 2
    for _ in range(n): push()
    for _ in range(q - n): ops.append("top")
else:
    for _ in range(q * 2 // 3): push()
    while len(ops) < q:
        ops.append("top")
        if len(ops) % 10 == 0:
            ops.append("pop")
            push()
    ops = ops[:q]
print(len(ops))
print("\n".join(ops))
