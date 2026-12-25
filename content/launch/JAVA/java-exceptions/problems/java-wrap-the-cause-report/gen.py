import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
pool = ["agra", "bhopal", "pune", "surat", "kota", "delhi", "patna", "ooty"]
words = ["x", "na", "lost", "torn", "blank"]
print(q)
for _ in range(q):
    k = 8 if kind in ("deep", "clean", "long") else rng.randint(1, 8)
    names = [rng.choice(pool[:2] if kind == "same" else pool) for _ in range(k)]
    if kind == "long":
        names = ["".join(rng.choice("abcdefgh") for _ in range(8)) for _ in range(k)]
    codes = [str(rng.choice([rng.randint(1, 99), -rng.randint(1, 99)])) for _ in range(k)]
    if kind in ("mix", "same", "zero", "word"):
        for i in range(k):
            if rng.random() < 0.2:
                codes[i] = "0" if kind == "zero" else rng.choice(words) if kind == "word" else rng.choice(words + ["0"])
    if kind in ("deep", "long"):
        codes[-1] = rng.choice(words + ["0"])
    if kind == "first":
        codes[0] = rng.choice(words + ["0"])
    print(k, *[x for pair in zip(names, codes) for x in pair])
