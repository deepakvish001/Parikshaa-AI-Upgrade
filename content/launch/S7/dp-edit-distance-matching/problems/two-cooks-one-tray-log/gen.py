import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind hi. Extra kinds aimed at near-miss solutions: second, clean, foreign, onea, oneb.
kind, hi = A[1], A[2]

if kind in ("second", "clean", "foreign", "onea", "oneb"):
    n = 1 if kind == "onea" else hi
    m = 1 if kind == "oneb" else hi
    a = "".join(rng.choice("ab") for _ in range(n))
    b = "".join(rng.choice("ab") for _ in range(m))
    if kind == "second":
        a = "a" * (n - 1) + "b"
        b = "a" * (m - 1) + "c"
        c = b + a
    elif kind == "foreign":
        c = "z" * (n + m)
    else:
        turns = [0] * n + [1] * m
        rng.shuffle(turns)
        words = [iter(a), iter(b)]
        c = "".join(next(words[t]) for t in turns)
    print(a)
    print(b)
    print(c)
    sys.exit()

letters = "abc"
n = hi if kind == "big" else rng.randint(1, hi)
m = hi if kind == "big" else rng.randint(1, hi)
a = "".join(rng.choice(letters) for _ in range(n))
b = "".join(rng.choice(letters) for _ in range(m))
i = j = 0
c = []
while i < n or j < m:
    if i < n and (j == m or rng.random() < 0.5):
        c.append(a[i])
        i += 1
    else:
        c.append(b[j])
        j += 1
for k in range(len(c)):
    if rng.random() < (0.3 if kind == "small" else 0.05):
        c[k] = rng.choice(letters)
print(a)
print(b)
print("".join(c))
