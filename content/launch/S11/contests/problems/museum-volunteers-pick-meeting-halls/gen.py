import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, seed = A[1], A[2], A[3], A[0]
S = 60000
if kind in ("path", "pathpairs", "pathall"):
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind in ("binary", "halves"):
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "deep":
    par = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
elif kind == "brush":
    par = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif kind == "arms":
    par = [1 if i in (2, 3) else i - 2 for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
groups = []
left = S
for j in range(q):
    cap = min(n, max(1, left - (q - j - 1)))
    if kind == "pathpairs":
        g = [1 + j % 3, n - j % 5]
    elif kind == "pathall":
        k = min(cap, S // q)
        g = list(range(1, k // 2 + 1)) + list(range(n - (k - k // 2) + 1, n + 1))
    elif kind == "arms":
        k = min(cap, max(2, S // q)) // 2 * 2
        k = max(2, min(k, (n - 1) // 2 * 2))
        a = list(range(n, 1, -2))[: k // 2]
        b = list(range(n - 1, 1, -2))[: k // 2]
        g = a + b
    elif n <= 50:
        k = rng.randint(1, min(cap, rng.choice([2, 4, n])))
        g = rng.sample(range(1, n + 1), k)
    else:
        k = min(cap, max(1, S // q))
        g = rng.sample(range(1, n + 1), k)
    g = list(set(g))
    rng.shuffle(g)
    left -= len(g)
    groups.append(g)
print(n, len(groups))
print(*par)
for g in groups:
    print(len(g), *g)
