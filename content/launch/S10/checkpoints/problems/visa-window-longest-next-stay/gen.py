import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
g, h = A[4], A[5]
visits = []
cur = 0
for i in range(n):
    a = cur + rng.randint(1, g)
    if kind == "single":
        b = a
    elif kind == "solid":
        a = cur + 1
        b = a + rng.randint(0, h)
    else:
        b = a + rng.randint(0, h)
    visits.append((a, b))
    cur = b
used = sum(b - a + 1 for a, b in visits)
top = 10**9
if kind == "wide":
    w = min(top, cur * 2 + rng.randint(2, 50))
    l = min(w - 1, used + rng.randint(1, max(2, used // 2)))
elif kind == "huge":
    w, l = top, top - 1
elif kind == "full":
    w = max(2, rng.randint(cur // 2, cur + 1))
    l = w - 1
elif kind == "one":
    w, l = max(2, rng.randint(2, cur + 2)), 1
elif kind == "edge":
    w = max(2, cur)
    l = max(1, min(w - 1, used))
else:
    w = max(2, rng.randint(2, cur + 3))
    l = rng.randint(1, w - 1)
w = min(w, top)
l = min(l, w - 1)
starts = []
for i in range(q):
    pick = i % 3
    if pick == 0:
        s = cur + 1
    elif pick == 1:
        s = cur + rng.randint(1, max(1, min(w, 3 * h + 3)))
    else:
        s = cur + rng.randint(1, max(1, min(w + 2, top - cur)))
    starts.append(min(s, top))
print(n, q, w, l)
for a, b in visits:
    print(a, b)
print(*starts)
