import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
s = [0] * n
chance = {"even": 1.0, "none": 0.0, "few": 0.05}.get(kind, 0.4)
strong = [rng.random() for _ in range(n)]
block = [i * max(1, n // 5) // n if kind == "blocks" else 0 for i in range(n)]
for i in range(n):
    for j in range(i):
        if block[i] != block[j]:
            x = 2 if block[i] > block[j] else 0
        elif kind == "ladder":
            x = 2
        elif kind == "steps":
            x = 1 if i - j == 1 else 2
        elif kind == "ring":
            x = 2 if (i - j) % 2 else 0
        elif rng.random() < chance:
            x = 1
        elif kind == "skill":
            x = 2 if strong[i] > strong[j] else 0
        else:
            x = rng.choice([0, 2])
        s[i] += x
        s[j] += 2 - x
if kind == "broken" and n > 1:
    a = s.index(min(s))
    b = s.index(max(s), a + 1) if max(s) in s[a + 1:] else s.index(max(s))
    if a != b:
        k = min(s[a], 2 * (n - 1) - s[b], rng.randint(1, 3))
        s[a] -= k
        s[b] += k
if kind == "moved" and n > 1:
    for _ in range(n):
        a, b = rng.randrange(n), rng.randrange(n)
        if s[a] > 0 and s[b] < 2 * (n - 1):
            s[a] -= 1
            s[b] += 1
if kind == "total":
    a = rng.randrange(n)
    s[a] += -1 if s[a] else 1 if n > 1 else 0
if kind == "tight":
    s = [2 * i for i in range(n)]
    s[0] += 1
    s[-1] -= 1
rng.shuffle(s)
print(n)
print(*s)
