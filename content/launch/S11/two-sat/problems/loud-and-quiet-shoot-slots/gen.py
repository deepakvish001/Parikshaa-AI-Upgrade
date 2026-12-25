import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, span = A[1], A[2], A[3]
def slot():
    a = rng.randint(1, span)
    return (a, min(10**9, a + rng.randint(0, max(1, span // (n if span > 1000 else 3)))))
crews = []
if kind == "random":
    for _ in range(n):
        crews.append((slot(), slot(), 1 if rng.random() < 0.5 else 0))
elif kind == "planted":
    cur = 1
    top = 1
    for i in range(n):
        loud = 1 if rng.random() < 0.4 else 0
        if loud:
            a = max(cur, top + 1)
            b = a + rng.randint(0, 20)
            cur = b + 1
            top = b
        else:
            a = cur + rng.randint(0, 3)
            b = a + rng.randint(0, 40)
            top = max(top, b)
        crews.append([(a, b), None, loud])
    for c in crews:
        a = rng.randint(1, top)
        c[1] = (a, a + rng.randint(0, 40))
    rng.shuffle(crews)
    crews = [(c[0], c[1], c[2]) if rng.random() < 0.5 else (c[1], c[0], c[2]) for c in crews]
elif kind == "quietpile":
    for i in range(n):
        crews.append(((1, 10**9), (1, 10**9), 0))
elif kind == "loudpile":
    for i in range(n):
        crews.append(((5, 10**9), (1, 5), 1))
elif kind == "cover":
    crews.append(((1, 10**9), (10**9, 10**9), 1))
    for i in range(n - 1):
        crews.append(((i + 2, i + 2), (i + 2, i + 3), 0))
    rng.shuffle(crews)
elif kind == "ladder":
    for i in range(n):
        x = 10 * i + 1
        crews.append(((x, x + 4), (x + 5, x + 10), 1))
    crews[0] = ((1, 1), (1, 1), 1)
    rng.shuffle(crews)
elif kind == "deadladder":
    for i in range(n - 1):
        x = 10 * i + 1
        crews.append(((x, x + 4), (x + 5, x + 10), 1))
    crews.append(((10 * n, 10 * n + 1), (10 * n, 10 * n + 1), 1))
    if n > 1:
        crews[0] = ((5, 5), (5, 5), 1)
        crews[n - 2] = ((10 * n - 12, 10 * n - 12), (10 * n - 12, 10 * n - 12), 1)
    rng.shuffle(crews)
print(len(crews))
for a, b, loud in crews:
    print(a[0], a[1], b[0], b[1], loud)
