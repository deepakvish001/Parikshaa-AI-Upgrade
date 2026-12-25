import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3] if len(A) > 3 else "mix"
n, q = A[1], A[2]
words = ["ab", "cd", "ab", "zz", "raat", "subah", "action", "cut"]
if kind == "one":
    n = 1
titles = [("same" if kind == "same" else rng.choice(words)) for _ in range(n)]
ops = ["S %d" % rng.randint(1, n)]
made = 1
for _ in range(q - 2):
    r = rng.random()
    if r < (0.7 if kind == "shoot" else 0.35):
        ops.append("S %d" % rng.randint(1, n))
        made += 1
    elif r < (0.75 if kind == "shoot" else 0.5 if kind != "rename" else 0.65):
        ops.append("R %d %s" % (rng.randint(1, n), "same" if kind == "same" else rng.choice(words)))
    elif r < 0.85:
        ops.append("P %d" % rng.randint(1, made))
    else:
        ops.append("C %d %d" % (rng.randint(1, made), rng.randint(1, made)))
ops.append("P %d" % rng.randint(1, made))
print(n, len(ops))
print(" ".join(titles))
print("\n".join(ops))
