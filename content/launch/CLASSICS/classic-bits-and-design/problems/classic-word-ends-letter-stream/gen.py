import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, length, kind, size = A[1], A[2], A[3], A[4]
def word(k, abc):
    return "".join(rng.choice(abc) for _ in range(k))
if kind in ("ab", "abc"):
    words = [word(rng.randint(1, size), kind) for _ in range(w)]
    stream = word(length, kind)
elif kind == "nested":
    words = ["a" * size + "b", "ab", "ba" + "a" * (size - 1)][:max(1, min(w, 3))]
    stream = "".join(rng.choice(["a", "a", "a", "b"]) for _ in range(length))
elif kind == "planted":
    words = [word(rng.randint(2, size), "abcde") for _ in range(w)]
    parts, total = [], 0
    while total < length:
        x = rng.choice(words)
        piece = x if rng.random() < 0.7 else x[:-1]
        parts.append(piece)
        total += len(piece)
    stream = "".join(parts)[:length]
elif kind == "miss":
    words = [word(size - 1, "ab") + "z" for _ in range(w)]
    stream = word(length, "ab")
elif kind == "deep":
    words = ["b" + "a" * (size - 1)] + [word(size, "cd") for _ in range(w - 1)]
    stream = "a" * length
else:
    words = [word(size, "abcdefghijklmnopqrstuvwxyz") for _ in range(w)]
    stream = word(length, "abcdefghijklmnopqrstuvwxyz")
print(w if kind != "nested" else len(words))
for x in words:
    print(x)
print(stream)
