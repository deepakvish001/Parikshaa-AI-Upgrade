import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = int(A[2])
big = int(A[3])
if kind == "none":
    lost = []
elif kind == "low":
    lost = list(range(0, rng.randint(1, 3)))
elif kind == "high":
    lost = [rng.randint(3, 5)]
elif kind == "some":
    lost = rng.sample(range(6), rng.randint(1, 4))
elif kind == "all":
    lost = list(range(31))
elif kind == "random":
    lost = rng.sample(range(31), rng.randint(3, 25))
elif kind == "even":
    lost = list(range(0, 31, 2))
elif kind == "top":
    lost = list(range(20, 31))
else:
    lost = list(range(1, 31))
rng.shuffle(lost)
w = [rng.randint(1, big) for _ in range(t)]
if big > 10**6:
    for i in range(0, t, 3):
        w[i] = max(1, min(big, 3 ** rng.randint(1, 31) // 2 + rng.randint(-2, 2)))
print(len(lost), t)
if lost:
    print(*lost)
print(*w)
