import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
abc = "abc"
if kind == "random":
    text = "".join(rng.choice(abc) for _ in range(n))
    word = "".join(rng.choice(abc) for _ in range(m))
elif kind == "hidden":
    text = "".join(rng.choice("abcde") for _ in range(n))
    word = "".join(text[i] for i in sorted(rng.sample(range(n), min(m, n))))
elif kind == "same":
    text = "a" * n
    word = "a" * m
elif kind == "missing":
    text = "a" * n
    word = "a" * (m - 1) + "b"
elif kind == "once":
    word = "".join(rng.choice(abc) for _ in range(m))
    text = list("x" * n)
    spots = sorted(rng.sample(range(n), min(m, n)))
    for at, ch in zip(spots, word):
        text[at] = ch
    text = "".join(text)
elif kind == "repeat":
    word = "".join(rng.choice(abc) for _ in range(m))
    text = ""
    while len(text) < n:
        for ch in word:
            text += ch + "x" * rng.randint(0, 2)
    text = text[:n]
elif kind == "starts":
    word = "a" * (m - 1) + "b"
    text = "a" * (n - 1) + "b"
else:
    word = ("ab" * m)[:m]
    text = "".join(rng.choice("ab") for _ in range(n))
print(text)
print(word)
