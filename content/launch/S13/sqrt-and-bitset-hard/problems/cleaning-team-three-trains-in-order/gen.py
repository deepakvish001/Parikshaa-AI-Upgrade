import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, k, S, q, top, kind = A[1], A[2], A[3], A[4], A[5], A[6]
sizes = [1] * k
if kind == "big3":
    for i in range(3):
        sizes[i] = min(T, max(1, (S - k) // 3))
elif kind == "full":
    sizes[0] = T
    for i in range(1, min(k, 3)):
        sizes[i] = max(1, min(T, (S - T - k) // 2))
elif kind == "even":
    sizes = [max(1, min(T, S // k))] * k
else:
    for _ in range(S - k):
        i = rng.randrange(k) if kind == "random" else min(rng.randrange(k), rng.randrange(k), rng.randrange(k))
        if sizes[i] < T:
            sizes[i] += 1
print(k, T, q)
for s in sizes:
    if kind == "clump" and s * 3 < T:
        first = rng.randint(1, T - 3 * s + 1)
        print(s, *sorted(rng.sample(range(first, first + 3 * s), s)))
    else:
        print(s, *sorted(rng.sample(range(1, T + 1), s)))
few = 3 if kind in ("big3", "full") else k
for _ in range(q):
    a, b, c = [rng.randint(1, min(few, k)) for _ in range(3)]
    if kind == "big3" and k >= 3:
        a, b, c = rng.sample([1, 2, 3], 3)
    low = 0 if T < 500 else top * 3 // 4
    print(a, b, c, rng.randint(low, top), rng.randint(low, top))
