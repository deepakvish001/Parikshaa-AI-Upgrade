import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
strokes = []
if kind == "chain":
    c = rng.sample(range(1, 3 * n + 5), n)
    for i in range(n):
        strokes.append((i, i + 1, c[i]))
elif kind == "nested":
    c = rng.sample(range(big - 3 * n, big), n)
    for i in range(n):
        strokes.append((i, 2 * n - i, c[i]))
elif kind == "equalsum":
    base = 0
    while len(strokes) < n:
        s = base * 10
        strokes.append((s, s + 3, 5 + 10 * base))
        if len(strokes) < n:
            strokes.append((s + 3, s + 6, 2 + 10 * base))
        if len(strokes) < n:
            strokes.append((s + 3, s + 6, 3 + 10 * base))
        base += 1
elif kind == "shared":
    c = rng.sample(range(1, 3 * n + 5), n)
    for i in range(n):
        strokes.append((rng.choice([0, 2]), rng.choice([5, 9]), c[i]))
elif kind == "apart":
    c = rng.sample(range(1, big), n)
    for i in range(n):
        strokes.append((3 * i, 3 * i + 2, c[i]))
elif kind == "wide":
    c = rng.sample(range(big - 5 * n, big), n)
    for i in range(n):
        s, e = sorted(rng.sample(range(0, big), 2))
        strokes.append((s, e, c[i]))
else:
    c = rng.sample(range(1, 3 * n + 5), n)
    for i in range(n):
        s, e = sorted(rng.sample(range(0, 15), 2))
        strokes.append((s, e, c[i]))
rng.shuffle(strokes)
print(n)
for t in strokes:
    print(*t)
