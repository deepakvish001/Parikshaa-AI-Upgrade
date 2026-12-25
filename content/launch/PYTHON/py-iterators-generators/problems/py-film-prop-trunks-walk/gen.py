import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, q, kind = A[1], A[2], A[3]
words = ["("]
depth = 1
top = 9 if size < 100 else 1000
while len(words) + depth < size:
    r = rng.randint(1, 100)
    room = len(words) + depth + 2 <= size
    if kind == "wide":
        words.append(str(rng.randint(1, top)))
        continue
    opening = {"deep": 45, "empty": 35, "flat": 2, "mix": 18}[kind]
    if r <= opening and depth < 100 and room:
        words.append("(")
        depth += 1
        if kind == "empty" and rng.randint(1, 2) == 1:
            words.append(")")
            depth -= 1
    elif r <= opening + (12 if kind == "deep" else 18) and depth > 1:
        words.append(")")
        depth -= 1
    else:
        words.append(str(rng.randint(1, top)))
words += [")"] * depth
print(" ".join(words))
print(q)
ks = [rng.randint(0, 4 if size < 100 else 200) for _ in range(q)]
if kind == "wide":
    ks = [100000] + [rng.randint(0, 3) for _ in range(q - 1)]
print(*ks)
