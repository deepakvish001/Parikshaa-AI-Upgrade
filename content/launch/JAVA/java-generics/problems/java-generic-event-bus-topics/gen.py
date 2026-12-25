import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, s, kind = A[1], A[2], A[3]
topics = ["sweets", "toys", "food"][: 1 if kind == "one" else 3]
pool = {"mix": ["sub", "unsub", "once", "relay", "pub", "pub"], "one": ["sub", "unsub", "once", "relay", "pub", "pub"],
        "plain": ["sub", "sub", "unsub", "pub"], "self": ["once", "once", "once", "pub"], "hand": ["relay", "relay", "sub", "unsub", "pub"],
        "full": ["sub", "sub", "pub", "pub", "pub"]}[kind]
print(s, q)
for _ in range(q):
    op = rng.choice(pool)
    b = rng.choice("wn")
    if op == "pub":
        x = rng.choice(["mela", "show", "rain"]) if b == "w" else rng.choice([0, -1000000000, 1000000000, rng.randint(-50, 50)])
    else:
        x = rng.randint(1, s)
    print(op, b, rng.choice(topics), x)
