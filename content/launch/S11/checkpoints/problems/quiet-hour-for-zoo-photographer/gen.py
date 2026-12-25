import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
pairs = []
def one():
    a = rng.randrange(T)
    b = rng.randrange(T - 1)
    if b >= a:
        b += 1
    return a, b
if kind == "short":
    for _ in range(n):
        a = rng.randrange(T)
        d = rng.randint(1, max(1, min(T - 1, T // (2 * n + 1) + 1)))
        pairs.append((a, (a + d) % T))
elif kind == "nowrap":
    for _ in range(n):
        a = rng.randrange(T - 1)
        pairs.append((a, min(T - 1, a + rng.randint(1, max(1, T // (n + 2))))))
elif kind == "nested":
    pairs.append((1 % T, T // 2 + 1 if T > 3 else 0))
    for _ in range(n - 1):
        a = rng.randint(1, max(1, T // 2 - 1))
        b = a + rng.randint(1, max(1, T // (4 * n) + 1))
        pairs.append((a, b % T if b % T != a else (a + 1) % T))
elif kind == "full":
    step = max(1, T // n)
    for i in range(n):
        a = min(T - 1, i * step)
        b = (a + step) % T
        if i == n - 1:
            b = 0
        pairs.append((a, b if a != b else (a + 1) % T))
elif kind == "middle":
    lo, hi = T // 3, 2 * T // 3
    for _ in range(n):
        a = rng.randrange(lo, max(lo + 1, hi))
        b = min(T - 1, a + rng.randint(1, max(1, (hi - lo) // (n + 1))))
        pairs.append((a, b if b != a else (a + 1) % T))
else:
    pairs = [one() for _ in range(n)]
rng.shuffle(pairs)
print(len(pairs), T)
for a, b in pairs:
    print(a, b)
