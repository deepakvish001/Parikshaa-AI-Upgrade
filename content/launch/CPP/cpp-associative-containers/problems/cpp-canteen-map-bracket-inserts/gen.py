import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, pool, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
names = set()
while len(names) < pool:
    size = rng.randint(1, 2 if pool <= 30 else 8)
    names.add("".join(rng.choice(letters) for _ in range(size)))
names = sorted(names)
rng.shuffle(names)
print(q)
for _ in range(q):
    name = rng.choice(names)
    r = rng.randint(1, 100)
    if kind == "strangers":
        cmd = "buy" if r <= 5 else "use" if r <= 50 else "ask"
    elif kind == "drain":
        cmd = "buy" if r <= 30 else "use" if r <= 85 else "ask"
    elif kind == "nobuy":
        cmd = "use" if r <= 50 else "ask"
    else:
        cmd = "buy" if r <= 40 else "use" if r <= 70 else "ask"
    if cmd == "buy":
        print(cmd, name, rng.randint(1, 3) if kind == "drain" else rng.randint(1, 1000))
    else:
        print(cmd, name)
