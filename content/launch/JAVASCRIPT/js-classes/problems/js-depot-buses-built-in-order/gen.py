import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
name = lambda: "".join(rng.choice("abc") for _ in range(rng.randint(1, 6)))
n = 0
types = {"plain": "V", "bus": "B", "sleep": "S"}
for i in range(q):
    if i == 0 or n == 0 or rng.random() < (0.6 if kind == "bad" else 0.2):
        t = types.get(kind, rng.choice("VBS"))
        low = 0 if kind in ("bad", "mix", "sleep") else 1
        s = rng.choice([low, 1, rng.randint(low, 60)])
        b = rng.choice([low, 1, rng.randint(low, 60)])
        if t == "V":
            print("new V", name())
        elif t == "B":
            print("new B", name(), s)
        else:
            print("new S", name(), s, b)
        if t == "V" or (s > 0 and (t == "B" or b > 0)):
            n += 1
        if n == 0 and i + 1 < q:
            pass
        continue
    op = rng.choice(["start", "tag", "tag", "grow", "rename"])
    j = rng.randint(1, n)
    if op == "grow":
        print(op, j, rng.randint(1, 20))
    elif op == "rename":
        print(op, j, name())
    else:
        print(op, j)
