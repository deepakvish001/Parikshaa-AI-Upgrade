import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
letters = "ab" if rng.random() < 0.5 else "abc"
s = [rng.choice(letters) for _ in range(n)]
odds = [x for x in range(3, n, 2)]
evens = [x for x in range(2, n, 2)]
if kind == "any":
    ks = [rng.randint(1, n) for _ in range(m)]
elif kind == "odd":
    ks = [rng.choice(odds or [1]) for _ in range(m)]
elif kind == "oddfull":
    ks = [rng.choice(odds or [1]) for _ in range(m - 1)] + [n]
elif kind == "full":
    ks = [rng.choice([1, n]) for _ in range(m - 1)] + [n]
elif kind == "even":
    ks = [rng.choice([1, n] if not evens else [rng.choice(evens)]) for _ in range(m)]
elif kind == "one":
    ks = [1] * m
elif kind == "half":
    ks = [n // 2 + (n // 2) % 2 for _ in range(m)]
elif kind == "halfodd":
    ks = [(n // 2) | 1 for _ in range(m)]
elif kind == "spread":
    ks = [3 + 2 * (i % max(1, (n - 3) // 2)) for i in range(m)]
if kind in ("oddfull", "odd", "halfodd", "spread"):
    for i in range(n):
        if rng.random() < 0.9:
            s[i] = "ab"[i % 2]
elif kind == "full":
    for i in range(n // 2):
        if rng.random() < 0.7:
            s[n - 1 - i] = s[i]
rng.shuffle(ks)
print(n, m)
print("".join(s))
print(*ks)
