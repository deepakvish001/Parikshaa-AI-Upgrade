import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "ABCD"
key = [rng.choice(letters) for _ in range(n)]
a, b = [], []
def wrong_of(c):
    return rng.choice([x for x in letters if x != c])
for i in range(n):
    if kind == "random":
        x = rng.choice(letters + "-")
        y = x if rng.random() < 0.5 else rng.choice(letters + "-")
    elif kind == "allmatch":
        x = y = wrong_of(key[i])
    elif kind == "nomatch":
        x = rng.choice(letters + "-")
        y = key[i] if x != key[i] else "-"
    elif kind == "blanks":
        x = y = wrong_of(key[i])
        r = rng.random()
        if r < 0.45:
            x = "-"
        elif r < 0.6:
            y = "-"
        elif r < 0.65:
            y = wrong_of(x)
    elif kind == "ties":
        x = y = wrong_of(key[i])
        if i % 4 == 2:
            x = y = key[i]
        if i % 4 == 3:
            x = y = "-"
    elif kind == "sparse":
        x = y = "-"
        if i == 0 or i == n - 1:
            x = y = wrong_of(key[i])
    else:
        x = y = wrong_of(key[i])
        if rng.random() < 0.15:
            x = y = key[i]
        elif rng.random() < 0.15:
            y = "-"
    a.append(x)
    b.append(y)
print(n)
print("".join(key))
print("".join(a))
print("".join(b))
