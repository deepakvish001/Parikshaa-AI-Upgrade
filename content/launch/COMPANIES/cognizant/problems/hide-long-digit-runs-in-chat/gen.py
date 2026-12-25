import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "mix":
    pool = "0123456789" * 3 + "-.-." * 3 + "ab"
elif kind == "dense":
    pool = "0123456789" * 3 + "-."
elif kind == "seps":
    pool = "12--..a"
else:
    pool = "0123456789"
k = rng.randint(3, 6)
s = "".join(rng.choice(pool) for _ in range(n))
if kind == "single":  # kills: separators counted as digits or ending the block
    s = "".join(str(rng.randint(0, 9)) if i % 2 == 0 else rng.choice("-.") for i in range(n))
    k = rng.randint(3, max(3, (n + 1) // 2))
elif kind == "double":  # kills: many separators joined
    s = "".join(("45" + rng.choice(["--", "..", "-.", ".-"])) for _ in range(n // 4 + 1))[:n]
    k = 3
elif kind == "exact":  # kills: more than k
    k = 7
    s = "".join(("1234-567x") for _ in range(n // 9 + 1))[:n]
elif kind == "full":  # one block as long as the message: kills slow walks
    k = 100000 if n >= 100000 else max(3, n)
print(k)
print(s)
