import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind, k = A[1], A[2], A[3]
words = ["(", "match"]
depth = 1
names = ["inn", "over", "spell", "pp"]
if kind == "deep":
    for _ in range(199):
        words += ["(", rng.choice(names)]
        depth += 1
for _ in range(size):
    r = rng.randint(0, 9)
    if kind == "flat":
        r = 9
    if kind == "empty" and r < 4:
        words += ["(", rng.choice(names), ")"]
    elif r < 2 and depth < 200:
        words += ["(", rng.choice(names)]
        depth += 1
    elif r < 4 and depth > 1:
        words.append(")")
        depth -= 1
    else:
        words.append(str(0 if kind == "zero" else rng.randint(0, 6)))
words += [")"] * depth
print(k)
print(*words)
