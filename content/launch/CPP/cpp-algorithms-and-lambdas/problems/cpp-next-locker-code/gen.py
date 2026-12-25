import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
letters = "abcdefghij0123456789"
t = 5 if kind in ("huge", "dist") else rng.randint(1, 5)
print(t)
for _ in range(t):
    n = 8 if kind in ("huge", "dist") else rng.randint(1, 6)
    if kind == "same":
        s = [rng.choice(letters)] * n
    elif kind == "two":
        s = [rng.choice("a1") for _ in range(n)]
    elif kind == "dist":
        s = rng.sample(letters, n)
    else:
        s = [rng.choice("abc12") for _ in range(n)] if kind != "huge" else rng.sample(letters, 6) + [rng.choice(letters)] * 2
    if kind == "last":
        s.sort(reverse=True)
    if kind == "first":
        s.sort()
    k = rng.randint(10**17, 10**18) if kind in ("huge", "dist", "big") else rng.randint(0, 30)
    print("".join(s), k)
