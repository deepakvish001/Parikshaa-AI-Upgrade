import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
if kind == "close": limit = rng.randint(1, 3)
elif kind == "mix": limit = rng.randint(1, 10)
else: limit = 10
words = {"mix": "run run run wide noball out",
         "free": "noball wide out out run noball",
         "close": "run out out noball wide",
         "long": "run run run run wide noball",
         "over": "run run run out"}[kind].split()
out = [f"{limit} {q}"]
wk = 0
for i in range(q):
    c = rng.choice(words)
    if c == "out": out.append("out")
    else: out.append(f"{c} {rng.randint(0, 4 if c == 'wide' else 6)}")
print("\n".join(out))
