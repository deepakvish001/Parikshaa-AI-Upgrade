import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = max(1, min(30000, n // 2)) if kind in ("same", "tail", "faded", "half") else rng.randint(1, max(1, min(30000, n // 2)))
other = {".": "-", "-": "."}
if kind == "same":
    tape, word = ["."] * n, ["."] * m
elif kind == "faded":
    tape, word = ["?"] * n, [rng.choice(".-") for _ in range(m)]
elif kind == "tail":
    # the only slips are the last two places of the word
    tape, word = ["."] * n, ["."] * m
    word[m - 1] = "-"
    if m > 1:
        word[m - 2] = "-"
elif kind == "half":
    tape, word = ["."] * n, ["."] * m
    word[m - 1] = "-"
    if m > 2:
        word[0] = "-"
elif kind == "random":
    tape = [rng.choice(".-??") for _ in range(n)]
    word = [rng.choice(".-??") for _ in range(m)]
else:
    base = [rng.choice(".-") for _ in range(rng.randint(1, 4))]
    tape = [base[i % len(base)] for i in range(n)]
    word = [base[i % len(base)] for i in range(m)]
    for _ in range(rng.randint(0, 2 + n // 2000)):
        i = rng.randrange(n)
        tape[i] = other[tape[i]] if tape[i] in other else "."
    for _ in range(rng.choice([0, 1, 2])):
        j = rng.randrange(m)
        word[j] = other[word[j]] if word[j] in other else "."
    if kind == "smudged":
        tape = ["?" if rng.random() < 0.2 else c for c in tape]
        word = ["?" if rng.random() < 0.2 else c for c in word]
print(n, m)
print("".join(tape))
print("".join(word))
