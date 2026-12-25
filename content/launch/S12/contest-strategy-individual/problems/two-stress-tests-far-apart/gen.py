import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
S = 14 if n <= 100 else 10**5
G = rng.randint(1, S - 2)
ent = []
for i in range(n):
    l = rng.randint(1, S - 1)
    r = rng.randint(l, S - 1)
    ent.append((l - 1, S - 1 - r))
def span(l, r):
    return (l - 1, S - 1 - r)
if kind == "points":
    ent = []
    for i in range(n):
        l = rng.randint(1, S - 1)
        ent.append(span(l, min(S - 1, l + rng.randint(0, 1))))
    G = rng.randint(1, S // 3)
elif kind == "trap":
    third = S // 4
    ent = []
    for i in range(n):
        k = i % 7
        if k < 2:
            ent.append(span(third, 3 * third))
        elif k < 4:
            ent.append(span(third, 2 * third - 1))
        elif k < 6:
            ent.append(span(2 * third + 1, 3 * third))
        else:
            ent.append(span(2 * third, 2 * third))
    G = 1
elif kind == "wide":
    G = S - 2
elif kind == "nested":
    ent = [span(l, S - l) for l in (rng.randint(1, S // 2) for _ in range(n))]
    G = rng.randint(S // 3, S // 2)
elif kind == "dead":
    ent = [(S, S) if i % 2 else e for i, e in enumerate(ent)]
elif kind == "none":
    ent = [(S, 0)] * n
elif kind == "one":
    G = 1
print(n, S, G)
for x, y in ent:
    print(x, y)
