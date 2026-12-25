import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
groups = ["O", "A", "B", "AB"]


def pick(letters, signs):
    return rng.choice(letters) + rng.choice(signs)


if kind == "mixed":
    bags = [pick(groups, "+-") for _ in range(n)]
    people = [pick(groups, "+-") for _ in range(m)]
elif kind == "ab":
    bags = [pick(["O", "A", "B", "AB"], "+-") for _ in range(n)]
    people = [pick(["AB", "A"], "+-") for _ in range(m)]
elif kind == "plus":
    bags = [pick(groups, "-") for _ in range(n)]
    people = [pick(groups, "+") for _ in range(m)]
elif kind == "nofit":
    bags = ["A+" for _ in range(n)]
    people = ["B-" for _ in range(m)]
elif kind == "late":
    bags = ["A+"] * (n - n // 3) + ["O-"] * (n // 3)
    people = ["O-"] * m
else:
    bags = ["O-"] * n
    people = [pick(groups, "+-") for _ in range(m)]
print("".join(bags))
print("".join(people))
