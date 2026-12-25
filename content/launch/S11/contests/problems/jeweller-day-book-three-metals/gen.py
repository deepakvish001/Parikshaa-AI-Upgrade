import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
big = 10**6
for i in range(n):
    if kind == "small":
        row = [rng.randint(0, 3) for _ in range(3)]
    elif kind == "zero":
        row = [0, 0, 0] if rng.random() < 0.8 else [rng.randint(0, 2) for _ in range(3)]
    elif kind == "equal":
        v = rng.randint(0, 5)
        row = [v, v, v]
    elif kind == "gold":
        row = [big - rng.randint(0, 3), rng.randint(1, 3), 0]
    elif kind == "copper":
        row = [0, rng.randint(0, 3), big - rng.randint(0, 3)]
    elif kind == "wave":
        high = (i // 7) % 2
        row = [big if high else 0, big // 2, 0 if high else big]
    elif kind == "heavy":
        front = i < n // 2
        row = [big, 0, 0] if front else [0, big, rng.randint(0, big)]
    elif kind == "falling":
        row = [big - 3 - rng.randint(0, 2), big - 1, big]
    else:
        row = [rng.randint(0, big) for _ in range(3)]
    print(*row)
