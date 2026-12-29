import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, p, kind = A[0], A[1], A[2], A[3]
dishes = ["paneer", "biryani", "rajma", "dosa", "kofta", "pulao"][: 2 if kind == "same" else 6]
out, sent = [], []
edits = {"busy": 0.45, "calm": 0.12}.get(kind, 0.25)
while len(out) < n:
    x = rng.random()
    if x < edits:
        out.append(f"edit {rng.randrange(p)} {rng.choice(dishes)}")
    elif x < edits + 0.25 or not sent:
        sent.append(f"m{len(sent) + 1}")
        out.append(f"send {rng.randrange(p)} {sent[-1]}")
    else:
        old = kind == "late" and rng.random() < 0.5
        out.append(f"get {rng.randrange(p)} {rng.choice(sent if old else sent[-4:])}")
print(len(out) + 1)
print(p)
print("\n".join(out))
