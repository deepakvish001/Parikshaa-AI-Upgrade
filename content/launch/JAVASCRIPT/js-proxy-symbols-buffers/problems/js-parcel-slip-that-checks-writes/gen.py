import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

f, q, kind = A[1], A[2], A[3]
names = ["weight", "stamps", "zone", "fee", "cod", "insured", "floor", "bag"][:f]
print(f, q)
rules = {}
for name in names:
    if kind == "wide":
        lo, hi = -10**6, 10**6
    elif kind == "tight":
        lo = rng.randint(-3, 3)
        hi = lo
    else:
        lo = rng.randint(-20, 20)
        hi = lo + rng.randint(0, 50)
    rules[name] = (lo, hi)
    print(name, lo, hi, rng.randint(lo, hi))
for _ in range(q):
    name = rng.choice(names)
    lo, hi = rules[name]
    r = rng.randint(1, 100)
    good = rng.choice([lo, hi, rng.randint(lo, hi), lo - 1, hi + 1])
    if kind == "names" and r <= 50:
        print("set", rng.choice(["constructor", "toString", "valueOf", "hasOwnProperty", "color", "Weight", "__proto__x"]), rng.choice([good, "red"]))
    elif kind == "types" and r <= 50:
        print("set", name, rng.choice([f"{lo}.5", f"{hi}.25", "abc", "ten", f"{lo}.0", good]))
    elif kind == "raw" and r <= 40:
        print("raw", name, rng.randint(-10**6, 10**6))
    elif kind == "drop" and r <= 40:
        print("drop", rng.choice(names + ["color"]))
    elif r <= 45:
        print("set", name, good)
    elif r <= 55:
        print("set", rng.choice(["color", "constructor", name + "s"]), good)
    elif r <= 62:
        print("set", name, rng.choice(["x", f"{lo}.5"]))
    elif r <= 72:
        print("raw", name, rng.randint(-100, 100))
    elif r <= 80:
        print("drop", name)
    else:
        print("get", name)
