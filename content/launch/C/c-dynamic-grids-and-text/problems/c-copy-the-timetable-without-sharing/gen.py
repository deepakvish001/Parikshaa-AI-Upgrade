import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"short": 4, "long": 100, "wide": 12, "one": 1, "same": 6}.get(kind, 12)
words = []
for _ in range(n):
    if kind == "long":
        words.append("".join(rng.choice("abc") for _ in range(rng.randint(90, 100))))
    elif kind == "same":
        words.append("aaaaaa")
    else:
        words.append("".join(rng.choice("abc") for _ in range(rng.randint(1, top))))
if kind == "long":
    q = min(q, 3000)
    n = len(words)
print(n, q)
for w in words:
    print(w)
for _ in range(q):
    cmd = rng.choice(["set", "set", "old", "swap", "cut"])
    i = rng.randint(1, n)
    if cmd in ("set", "old"):
        print(cmd, i, rng.randint(1, min(100, top + 1)), rng.choice("xyz"))
    elif cmd == "swap":
        print(cmd, i, rng.randint(1, n))
    else:
        print(cmd, i, rng.randint(1, min(100, top)))
