import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, m, kind = A[1], A[2], A[3]
letters = "abc"[: rng.randint(1, 3)]
base = min(len(letters), s)
parts = [f"0 {letters[i]}" for i in range(base)]
for i in range(base + 1, s + 1):
    if kind == "double":
        parts.append(f"{i - 1} {i - 1}")
    elif kind == "grow":
        parts.append(f"{i - 1} {rng.randint(1, base)}")
    elif kind == "fib":
        parts.append(f"{i - 1} {max(1, i - 2)}")
    elif kind == "near":
        parts.append(f"{rng.randint(max(1, i - 3), i - 1)} {rng.randint(max(1, i - 3), i - 1)}")
    elif rng.random() < 0.15:
        parts.append(f"0 {rng.choice(letters)}")
    else:
        parts.append(f"{rng.randint(1, i - 1)} {rng.randint(1, i - 1)}")
total = 1000
if m == 1:
    words = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 4)))] if s < 30 else ["a" * total]
elif kind == "double" and s > 30:
    words = ["a" * rng.randint(1, max(1, total // m * 2 - 1)) for _ in range(m)]
    while sum(map(len, words)) > total:
        words.pop()
else:
    top = max(1, min(5, total // m)) if s < 30 else max(1, total // m)
    words = ["".join(rng.choice(letters) for _ in range(rng.randint(1, top))) for _ in range(m)]
print(s, len(words))
print("\n".join(parts))
print("\n".join(words))
