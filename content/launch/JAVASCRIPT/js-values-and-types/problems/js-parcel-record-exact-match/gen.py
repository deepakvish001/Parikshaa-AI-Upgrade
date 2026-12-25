import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
atoms = ["n:0", "n:-0", "b:0", "n:NaN", "n:5", "b:5", "s:5", "s:", "T", "F", "N", "U", "n:0.5", "n:Infinity", "s:NaN", "n:1", "s:true", "s:null"]
big = ["n:9007199254740992", "b:9007199254740992", "b:9007199254740993", "n:9007199254740993", "n:9007199254740991", "b:9007199254740991", "n:100000000000000000000", "b:100000000000000000000", "b:100000000000000000001"]
def atom():
    pool = big if kind == "big" else ["n:0", "n:-0", "b:0"] if kind == "zero" else atoms
    return rng.choice(pool)
def value(d):
    if d < 3 and rng.random() < (0.6 if kind in ("nest", "long") else 0.15):
        k = rng.randint(0, 3)
        return ["A", str(k)] + sum((value(d + 1) for _ in range(k)), [])
    return [atom()]
twin = {"n:5": "b:5", "b:5": "n:5", "n:0": "b:0", "b:0": "n:0", "n:-0": "n:0", "s:5": "n:5", "N": "U", "U": "N"}
print(t)
for i in range(t):
    if kind == "wide":
        a = ["A", "25"] + [atom() for _ in range(25)]
    elif kind == "deep":
        a = ["A", "1"] * 20 + [atom()]
    else:
        a = value(0)
    b = list(a)
    r = rng.random()
    if r < 0.25:
        j = rng.randrange(len(b))
        if b[j] != "A" and (j == 0 or b[j - 1] != "A"):
            b[j] = twin.get(b[j], atom())
    elif r < 0.4:
        b = value(0)
    elif r < 0.5 and a[0] == "A":
        x = atom()
        b = ["A", str(int(a[1]) + 1)] + a[2:] + [x]
        if rng.random() < 0.5:
            a, b = b, a
    print(*a)
    print(*b)
