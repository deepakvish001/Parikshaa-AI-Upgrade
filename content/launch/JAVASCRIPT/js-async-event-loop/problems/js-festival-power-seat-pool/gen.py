import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
units = A[3]
out = [f"{n} {units}"]
for i in range(n):
    size = rng.randint(1, units)
    how = rng.choices(["ok", "fail", "throw"], [0.7, 0.2, 0.1])[0]
    d = rng.randint(0, 8)
    if kind == "one": size = 1
    elif kind == "full": size = units
    elif kind == "small": size = rng.randint(1, max(1, units // 4))
    elif kind == "bigsmall": size = units if i % 3 == 0 else 1
    elif kind == "allfail": how = rng.choice(["fail", "throw"])
    elif kind == "throws": how = "throw" if rng.random() < 0.8 else "ok"
    elif kind == "same": d = 5
    elif kind == "slowfirst": d = 1000 if i == 0 else rng.randint(0, 3)
    elif kind == "long": d = rng.randint(0, 1000)
    if how == "throw": d = 0
    out.append(f"{size} {how} {d} {rng.randint(1, 1000)}")
print("\n".join(out))
