import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = n > 1000
step = 10**9 // (n + 2)
gap = step // 3 if big else 4
x = rng.randint(1, max(1, gap))
slots = []
for i in range(n):
    a = x
    b = a + rng.randint(0, max(1, gap))
    slots.append((a, b))
    x = b + rng.randint(1, max(1, gap))
top = x + 3
if n == 0 or kind == "random":
    s, e = sorted((rng.randint(0, top), rng.randint(0, top)))
elif kind == "all":
    s, e = 0, top
elif kind == "front":
    s, e = 0, slots[0][0] - 1
elif kind == "back":
    s, e = slots[-1][1] + 1, top
elif kind == "gap":
    i = rng.randrange(n)
    s = slots[i][1] + 1
    e = max(s, (slots[i + 1][0] - 1) if i + 1 < n else s + 2)
    if i + 1 < n and e >= slots[i + 1][0]:
        s, e = 0, 0
elif kind == "touch":
    i, j = sorted((rng.randrange(n), rng.randrange(n)))
    s = slots[i][1]
    e = max(s, slots[j][0])
elif kind == "inside":
    a, b = slots[rng.randrange(n)]
    s = rng.randint(a, b)
    e = rng.randint(s, b)
elif kind == "tail":
    s, e = slots[n // 2][0], top
else:
    s, e = slots[-1][0], slots[-1][1]
print(n)
for a, b in slots:
    print(a, b)
print(s, e)
