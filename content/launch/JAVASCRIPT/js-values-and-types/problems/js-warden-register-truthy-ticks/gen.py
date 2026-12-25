import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
t = A[1]
total = A[2]
pool = ["true", "false", "0", "1", "-3", "0.5", '""', '" "', '"0"', '"false"', '"no"', "null", "undefined", "[]", "{}", "[0]", '"null"']
def one():
    if kind == "good":
        return rng.choice(["true", "1", '"0"', '"false"', "[]", "{}", '" "', "-1"])
    if kind == "odd":
        return rng.choice(['"0"', "[]", "{}", "[0]", '"false"', "null"])
    if kind == "bad":
        return rng.choice(["false", "0", '""', "null", "undefined"])
    return rng.choice(pool)
rows = [str(t)]
left = total
for i in range(t):
    k = left if i == t - 1 else rng.randint(0, min(left, 2 * total // t))
    left -= k
    rows.append(str(k))
    rows += [one() for _ in range(k)]
print("\n".join(rows))
