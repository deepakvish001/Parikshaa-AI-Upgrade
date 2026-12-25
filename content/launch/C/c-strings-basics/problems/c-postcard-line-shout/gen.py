import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
printable = "".join(chr(i) for i in range(32, 127))
pools = {"words": "abcdefghij KLM   ", "signs": "az{|}~`@[ 09!", "any": printable, "spaces": "   a", "full": printable, "lower": "abcdefghijklmnopqrstuvwxyz"}
print(t)
for i in range(t):
    n = 100 if kind in ("full", "lower") else rng.randint(0, 14)
    s = "".join(rng.choice(pools[kind]) for _ in range(n))
    if i == t - 1 and s.strip() == "":
        s = "ok"
    if i == t - 1:
        s = s.rstrip()
    print(s)
