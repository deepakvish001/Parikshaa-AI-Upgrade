import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, k, kind = A
names = ["asha", "ravi", "meena", "kabir", "zoya", "dev"]
items = ["bat", "pads", "cap", "gloves", "shoes", "helmet", "ball", "tape"]
runs = lambda: rng.randint(0, 2 if kind == "small" else 400)
print(rng.choice(names))
print(k, *[runs() for _ in range(k)])
m = rng.randint(0, 3)
print(m, *[f"{x}:{rng.randint(0, 9)}" for x in rng.sample(items, m)])
print(q)
sizes = [k]
for i in range(q):
    p = rng.randrange(len(sizes))
    if kind == "chain":
        p = len(sizes) - 1 if rng.random() < 0.7 else 0
    if i == q - 1 or rng.random() < 0.3:
        print("show", p)
        continue
    ops = {"fix": ["fix", "fix", "copy", "bat"], "kit": ["gear", "drop", "copy"], "name": ["call", "copy"]}.get(kind, ["copy", "bat", "fix", "gear", "drop", "call"])
    op = rng.choice(ops)
    if op == "copy" and len(sizes) < 60:
        print("copy", p)
        sizes.append(sizes[p])
    elif op == "bat" and sizes[p] < 100:
        print("bat", p, runs())
        sizes[p] += 1
    elif op == "fix" and sizes[p]:
        print("fix", p, rng.randrange(sizes[p]), runs())
    elif op == "gear":
        print("gear", p, rng.choice(items), rng.randint(0, 9))
    elif op == "drop":
        print("drop", p, rng.choice(items))
    elif op == "call":
        print("call", p, rng.choice(names))
    else:
        print("show", p)
