import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, n, kind = A[1], A[2], A[3]
letters = "ab"
if kind in ("random", "wide"):
    if kind == "wide":
        letters = "abcdefghijklmnopqrstuvwxyz"
    ring = "".join(rng.choice(letters) for _ in range(size))
elif kind == "same":
    ring = "a" * size
elif kind in ("periodic", "cuts"):
    p = rng.choice([d for d in range(1, size) if size % d == 0])
    unit = "".join(rng.choice(letters) for _ in range(p))
    ring = unit * (size // p)
elif kind == "nearly":
    ring = "a" * (size - 1) + "b"
else:
    unit = "".join(rng.choice("abc") for _ in range(int(A[4]) if len(A) > 4 else 2))
    ring = (unit * size)[:size]
double = ring + ring
words = []
budget = 200000
lengths = [rng.randint(1, size - 1) for _ in range(4)]
lengths += [size - l for l in lengths] + [size // 2, size - size // 2]
lengths = [l for l in lengths if 0 < l < size]
while len(words) < n:
    l = rng.choice(lengths) if size > 50 or rng.random() < 0.8 else rng.randint(1, size + 2)
    if kind == "same" and size > 50:
        l = size // 2
    s = rng.randrange(size)
    w = double[s:s + l] if l <= size else "a" * l
    if kind not in ("same", "nearly") and rng.random() < 0.1:
        w = "".join(rng.choice(letters) for _ in range(l))
    if len(w) > budget - (n - len(words) - 1):
        lengths = [1, size - 1] if size <= 2 else [1, 2]
        w = w[:1]
    budget -= len(w)
    words.append(w)
rng.shuffle(words)
print(ring)
print(len(words))
print("\n".join(words))
