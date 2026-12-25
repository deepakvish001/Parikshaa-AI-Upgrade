import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
pool = {"small": ["ravi", "meena", "asha", "john"], "empty": ["ravi", "meena", "asha"], "odd": ["constructor", "__proto__", "toString", "7", "07"], "wide": ["v%d" % i for i in range(150)]}[kind]
def names():
    if kind == "wide":
        k = rng.randint(50, 100)
    elif kind == "empty" and rng.random() < 0.6:
        k = 0
    else:
        k = rng.randint(0, 5)
    return [rng.choice(pool) for _ in range(k)]
ops = []
made = []
for x in "abc":
    w = names()
    ops.append(" ".join(["list", x, str(len(w))] + w))
    made.append(x)
while len(ops) < q:
    r = rng.random()
    if r < 0.4:
        z = rng.choice("abcde")
        ops.append(" ".join([rng.choice(["any", "both", "only"]), z, rng.choice(made), rng.choice(made)]))
        if z not in made:
            made.append(z)
    elif r < 0.55:
        ops.append("add %s %s" % (rng.choice(made), rng.choice(pool)))
    else:
        ops.append("show " + rng.choice(made))
print(len(ops))
print("\n".join(ops))
