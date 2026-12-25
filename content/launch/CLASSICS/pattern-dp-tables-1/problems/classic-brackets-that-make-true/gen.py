import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rules = "&|^"
if kind == "all_t":
    votes = "T" * n
    ops = [rng.choice(rules) for _ in range(n - 1)]
elif kind == "all_f":
    votes = "F" * n
    ops = [rng.choice(rules) for _ in range(n - 1)]
elif kind in ("and", "or", "xor"):
    votes = "".join(rng.choice("TF") for _ in range(n))
    ops = [{"and": "&", "or": "|", "xor": "^"}[kind]] * (n - 1)
elif kind == "true_or":
    votes = "T" * n
    ops = ["|"] * (n - 1)
elif kind == "true_and":
    votes = "T" * n
    ops = ["&"] * (n - 1)
elif kind == "mostly_t":
    votes = "".join("F" if rng.random() < 0.08 else "T" for _ in range(n))
    ops = [rng.choice(rules) for _ in range(n - 1)]
else:
    votes = "".join(rng.choice("TF") for _ in range(n))
    ops = [rng.choice(rules) for _ in range(n - 1)]
out = votes[0]
for i in range(n - 1):
    out += ops[i] + votes[i + 1]
print(out)
