import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
label = perm(n)
if kind == "back":
    print(n, n - 1)
    print(*arr(n, 1, 2))
    for i in range(1, n):
        print(i + 1, i)
    sys.exit()
seen = set()
while len(seen) < min(m, n * (n - 1) // 2):
    a, b = rng.randint(1, n), rng.randint(1, n)
    if kind == "near":
        b = a + rng.randint(1, 3)
        if b > n:
            continue
    if a != b:
        seen.add((min(a, b), max(a, b)))
e = sorted(seen)
rng.shuffle(e)
if kind == "cycle" and e:
    a, b = e[0]
    e.append((b, a))
hall = [0] * n
for i in range(n):
    hall[label[i] - 1] = 1 + i % 2 if kind == "near" else rng.randint(1, 2)
print(n, len(e))
print(*hall)
for a, b in e:
    print(label[a - 1], label[b - 1])
