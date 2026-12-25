import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2] if len(A) > 2 else "mix"
q, total = A[1], 0
LIM = {"byte": 127, "short": 32767, "int": 2**31 - 1, "long": 2**63 - 1, "integer": 2**31 - 1, "biglong": 2**63 - 1}
def num(t):
    m = LIM[t]
    return rng.choice([m, -m - 1, 0, -1, rng.randint(-100, 100), rng.randint(-m - 1, m)])
def word():
    return "".join(rng.choice("abxyz") for _ in range(rng.randint(1, 8)))
def big():
    return rng.choice([2**31 - 1, -2**31, rng.randint(-100, 100), 2**31 - 1])
lines = []
for i in range(q):
    kinds = ["byte", "short", "int", "long", "integer", "biglong", "char", "bigchar", "text", "list", "array"]
    if kind == "groups":
        kinds = ["list", "array"]
    elif kind == "boxes":
        kinds = ["integer", "biglong", "bigchar", "int", "long", "char"]
    t = rng.choice(kinds)
    if t in LIM:
        lines.append("%s %d" % (t, num(t)))
    elif t in ("char", "bigchar"):
        lines.append("%s %s" % (t, rng.choice("abxyz")))
    elif t == "text":
        lines.append("text " + word())
    else:
        k = rng.randint(0, 4)
        if kind == "huge" and t == "array":
            k = rng.randint(0, 60)
        sign = big() if rng.random() < 0.5 else None
        vals = [big() if sign is None else sign for _ in range(k)]
        total += k
        lines.append(" ".join([t, str(k)] + [str(x) for x in vals]))
if kind == "giant":
    lines = ["array %d %s" % (A[3], " ".join([str(rng.choice([2**31 - 1, -2**31]) if len(A) < 5 else 2**31 - 1)] * A[3])), "list 1 5", "integer 5"]
print(len(lines))
print("\n".join(lines))
