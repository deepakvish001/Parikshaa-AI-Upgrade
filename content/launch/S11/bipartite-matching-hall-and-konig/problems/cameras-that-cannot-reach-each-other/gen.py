import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m = A[2], A[3]
s = set()
label = list(range(1, n + 1))
rng.shuffle(label)
if kind == "path":
    s = {(i, i + 1) for i in range(n - 1)}
elif kind == "cycle":
    s = {(i, (i + 1) % n) for i in range(n)} if n > 1 else set()
elif kind == "layers":
    w = A[4]
    while len(s) < m:
        a = rng.randrange(n)
        b = (a // w + 1) * w + rng.randrange(w)
        if b < n:
            s.add((a, b))
        elif n <= w:
            break
elif kind == "dag":
    while len(s) < min(m, n * (n - 1) // 2):
        a, b = sorted(rng.sample(range(n), 2))
        s.add((a, b))
elif kind == "zigzag":
    half = n // 2
    for i in range(half):
        s.add((i, half + i))
        if i + 1 < half:
            s.add((i + 1, half + i))
elif kind == "star":
    s = {(0, i) if i % 2 else (i, 0) for i in range(1, n)}
elif kind == "knots":
    for i in range(0, n - 2, 3):
        s |= {(i, i + 1), (i + 1, i)}
    while len(s) < min(m, n * (n - 1) // 2):
        a, b = sorted(rng.sample(range(n), 2))
        s.add((a, b))
else:
    while len(s) < min(m, n * (n - 1)):
        a, b = rng.sample(range(n), 2)
        s.add((a, b))
s = sorted(s)[:3000]
rng.shuffle(s)
print(n, len(s))
for a, b in s:
    print(label[a], label[b])
