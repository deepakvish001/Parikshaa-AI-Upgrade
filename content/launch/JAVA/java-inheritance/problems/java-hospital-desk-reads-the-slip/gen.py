import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for i in range(q):
    if kind == "bills":
        t = i >= q * 3 // 4
    else:
        t = rng.randint(1, {"asks": 2, "few": 20}.get(kind, 5)) == 1
    if t:
        print("t")
        continue
    d = {"day": "D", "night": "N"}.get(kind, rng.choice("DN"))
    s = {"held": "H", "child": "C", "adult": "P"}.get(kind, rng.choice("PCH"))
    top = 100 if s == "P" else 12
    print("v", d, s, top if kind == "old" else rng.randint(1, top))
