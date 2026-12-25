import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
made = 0
print(q)
for k in range(q):
    r = rng.randint(1, 10)
    if made == 0 or r <= 2 or (kind == "many" and r <= 5):
        made += 1
        s = 1 if kind == "one" else rng.choice([1, 4]) if kind == "cub" else rng.randint(1, 4)
        print(1, s, "a%d" % made)
    elif r <= 5:
        print(2, rng.randint(1, made))
    elif r <= 7:
        print(3, rng.randint(1, made))
    elif r <= 8:
        s = 1 if kind == "one" else rng.choice([1, 1, 4] if kind == "cub" else [1, 2, 3, 4])
        print(4, s, "s%d" % k)
    else:
        print(5, rng.randint(1, made), rng.randint(1, 100))
