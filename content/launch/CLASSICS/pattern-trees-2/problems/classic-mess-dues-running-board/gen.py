import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, form, vals = A[1], A[2], A[3]
left = [0] * (n + 1)
right = [0] * (n + 1)
free = [(1, 0), (1, 1)]
for i in range(2, n + 1):
    if form == "random":
        p, side = free.pop(rng.randrange(len(free)))
    elif form == "deep":
        p, side = free.pop(rng.randrange(max(0, len(free) - 3), len(free)))
    elif form == "left":
        p, side = i - 1, 0
    elif form == "right":
        p, side = i - 1, 1
    elif form == "zigzag":
        p, side = i - 1, i % 2
    else:
        p, side = i // 2, i % 2
    (right if side else left)[p] = i
    if form in ("random", "deep"):
        free.append((i, 0))
        free.append((i, 1))
if vals == "small":
    keys = rng.sample(range(-20, 40), n)
elif vals == "digits":
    keys = rng.sample(range(1, 100000), n)
elif vals == "high":
    keys = list(range(10**6 - n + 1, 10**6 + 1))
elif vals == "low":
    keys = list(range(-(10**6), -(10**6) + n))
else:
    keys = rng.sample(range(-(10**6), 10**6 + 1), n)
keys.sort()
key = [0] * (n + 1)
stack, node, at = [], 1, 0
while stack or node:
    while node:
        stack.append(node)
        node = left[node]
    node = stack.pop()
    key[node] = keys[at]
    at += 1
    node = right[node]
print(n)
print(*key[1:])
for i in range(1, n + 1):
    print(left[i], right[i])
