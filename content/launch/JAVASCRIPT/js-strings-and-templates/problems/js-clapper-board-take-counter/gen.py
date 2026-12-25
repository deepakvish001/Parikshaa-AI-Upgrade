import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = 2000 if kind == "big" else rng.randint(1, 12)
pool = list("abc123 ._-!?$&{}") + ["\\", "\\n", "${a}"]
def value():
    if kind == "empty" and rng.random() < 0.6:
        return ""
    return " ".join("".join(rng.choice(pool) for _ in range(rng.randint(0, 5))).split())
places = {"twins": [1, 2], "raw": [3, 4], "one": [rng.randint(1, 6)], "plain": [5], "glue": [6], "mix": [1, 2, 3, 4, 5, 6], "empty": [1, 3, 6], "big": [1, 2, 3, 4, 5, 6]}[kind]
need_count = {1: 2, 2: 2, 3: 1, 4: 1, 5: 0, 6: 3}
print(q)
for _ in range(q):
    p = rng.choice(places)
    print("|".join([str(p)] + [value() for _ in range(need_count[p])]).strip())
