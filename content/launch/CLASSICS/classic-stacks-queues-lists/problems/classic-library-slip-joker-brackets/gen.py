import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = A[2]
length = A[3]
def valid_string(n):
    out = []
    depth = 0
    while len(out) < n:
        if depth and (rng.random() < 0.5 or len(out) + depth >= n):
            out.append(")"); depth -= 1
        else:
            out.append("("); depth += 1
    return out + [")"] * depth
def one(n):
    if kind == "mix":
        return "".join(rng.choice("()*") for _ in range(n))
    if kind == "few":
        return "".join(rng.choice("((()))*") for _ in range(n))
    if kind == "near":
        s = valid_string(n)
        for _ in range(rng.randint(1, 3)):
            i = rng.randrange(len(s))
            s[i] = rng.choice("()*")
        return "".join(s)
    if kind == "starsfirst":
        k = rng.randint(1, max(1, n // 2))
        return "*" * k + "(" * rng.randint(1, max(1, n - k))
    if kind == "negative":
        k = rng.randint(1, max(1, n // 3))
        return "*" * k + ")" * rng.randint(0, k) + "(" * rng.randint(1, k)
    if kind == "allstar":
        return "*" * n
    if kind == "deepyes":
        return "(" * (n // 2) + "*" * (n - n // 2)
    if kind == "deepno":
        return "*" * (n - n // 2) + "(" * (n // 2)
    return ("(*" * n)[:n - 1] + "("
if kind == "bigno":
    rows = ["*" * (length // 2) + "(" * (length // 2)]
else:
    rows = [one(rng.randint(1, length) if t > 1 else length) for _ in range(t)]
print(len(rows))
print("\n".join(rows))
