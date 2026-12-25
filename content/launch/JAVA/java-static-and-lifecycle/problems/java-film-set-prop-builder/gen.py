import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2] if len(A) > 2 else "mix"
q = A[1]
def word():
    return rng.choice(["mask", "drum", "flag", "lamp", "hat", "a", "zzzzzz"])
ops = ["B " + word(), "X 1"]
btags = [0]
ptags = [0]
while len(ops) < q - 1:
    r = rng.random()
    if kind == "reuse":
        r = rng.choice([0.2, 0.5, 0.5, 0.9])
    if kind == "with":
        r = rng.choice([0.7, 0.7, 0.9, 0.5, 0.3])
    if r < 0.1:
        ops.append("B " + word())
        btags.append(0)
    elif r < 0.18:
        ops.append("V %d %d" % (rng.randint(1, len(btags)), rng.choice([0, 10, 10**6, rng.randint(0, 100)])))
    elif r < 0.4:
        b = rng.randrange(len(btags))
        if btags[b] >= 8:
            b = len(btags)
            ops.append("B " + word())
            btags.append(0)
        else:
            btags[b] += 1
            ops.append("T %d %s" % (b + 1, word()))
    elif r < 0.6:
        b = rng.randrange(len(btags))
        ptags.append(btags[b])
        ops.append("X %d" % (b + 1))
    elif r < 0.75:
        j = rng.randrange(len(ptags))
        if kind == "with" and rng.random() < 0.5:
            j = 0
        if ptags[j] < 8:
            ptags.append(ptags[j] + 1)
            ops.append("W %d %s" % (j + 1, word()))
    else:
        ops.append("S %d" % rng.randint(1, len(ptags)))
ops.append("S 1")
print(len(ops))
print("\n".join(ops))
