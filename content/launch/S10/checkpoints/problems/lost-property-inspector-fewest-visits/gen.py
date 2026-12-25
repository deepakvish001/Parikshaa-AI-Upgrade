import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, last, width, kind = A[1], A[2], A[3], A[4]
items = []
if kind == "random":
    for _ in range(n):
        s = rng.randint(1, last)
        items.append((s, min(last, s + rng.randint(0, width - 1))))
elif kind == "points":
    for _ in range(n):
        s = rng.randint(1, last)
        items.append((s, s))
elif kind == "long":
    for _ in range(n):
        items.append((rng.randint(1, width), last - rng.randint(0, width - 1)))
elif kind == "chain":
    step = max(1, last // max(1, n))
    for i in range(n):
        s = min(last, 1 + i * step)
        items.append((s, min(last, s + width - 1)))
elif kind == "blocks":
    for i in range(n):
        base = (i * width) % max(1, last - width + 1)
        base -= base % width
        items.append((base + 1, min(last, base + width)))
elif kind == "tail":
    items.append((1, width))
    for _ in range(n - 1):
        s = rng.randint(max(1, last - width), last)
        items.append((s, min(last, s + rng.randint(0, width))))
else:
    for _ in range(n):
        half = rng.randint(0, width)
        mid = last // 2 + 1
        items.append((max(1, mid - half), min(last, mid + rng.randint(0, width))))
rng.shuffle(items)
print(len(items))
for s, t in items:
    print(s, t)
