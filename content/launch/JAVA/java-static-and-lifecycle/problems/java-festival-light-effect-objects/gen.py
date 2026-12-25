import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2] if len(A) > 2 else "mix"
q = A[1]
kinds = ["add", "cap", "rise", "echo"]
if kind == "rise":
    kinds = ["rise", "rise", "echo"]
def val():
    if kind == "big":
        return rng.choice([10**9, 10**9, -10**9, rng.randint(-10**9, 10**9)])
    return rng.choice([0, 1, -1, rng.randint(-9, 9), rng.randint(-9, 9)])
def make():
    if kind == "twins":
        return "M %s %d" % (rng.choice(["rise", "echo"]), rng.randint(1, 2))
    return "M %s %d" % (rng.choice(kinds), val())
ops = [make()]
made = 1
if kind == "long":
    ops = ["M rise 1000000000"]
for _ in range(q - 2):
    r = rng.random()
    if kind == "long":
        ops.append("U 1 %d" % val() if r < 0.95 else "C 5 1 1 1 1 1 %d" % val())
        continue
    if r < (0.3 if kind == "twins" else 0.15) or made < 2:
        ops.append(make())
        made += 1
    elif r < 0.7:
        ops.append("U %d %d" % (rng.randint(1, made), val()))
    else:
        m = rng.randint(1, 5)
        ops.append("C %d %s %d" % (m, " ".join(str(rng.randint(1, made)) for _ in range(m)), val()))
ops.append("U 1 %d" % val())
print(len(ops))
print("\n".join(ops))
