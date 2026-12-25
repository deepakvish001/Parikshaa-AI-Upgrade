import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
runs = A[3]
top = 10**9 if kind in ("wide", "deepwide") else 6 * runs + 5
pts = sorted(rng.sample(range(top), 2 * runs))
pts[-1] = top - 1
shape = []
depth = 0
opened = 0
for i in range(2 * runs):
    if kind in ("deep", "deepwide", "self"):
        up = opened < runs and (kind != "self" or depth == 0 or rng.random() < 0.6)
    elif kind == "flat":
        up = depth == 0
    elif kind == "star":
        up = depth == 0 or (depth == 1 and opened < runs)
    else:
        up = opened < runs and (depth == 0 or rng.random() < 0.55)
    shape.append(up)
    depth += 1 if up else -1
    opened += up
print(n, 2 * runs)
stack = []
for up, t in zip(shape, pts):
    if up:
        job = 0 if kind == "self" else rng.randrange(n)
        stack.append(job)
        print(job, "start", t)
    else:
        print(stack.pop(), "end", t)
