import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
names = ["ladoo", "barfi", "peda", "jalebi", "a", "abcdefghij"]
for _ in range(q):
    box = {"one": 1, "two": 2}.get(kind) or rng.randint(1, 2)
    cmd = rng.choice({"puts": ["put", "put", "put", "take"], "takes": ["take", "look", "put"]}.get(kind, ["put", "look", "take"]))
    if cmd != "put":
        print(box, cmd)
    elif box == 1:
        print(box, cmd, rng.choice(names))
    else:
        print(box, cmd, rng.choice([0, -1, 5, 1000000000, -1000000000, rng.randint(-100, 100)]))
