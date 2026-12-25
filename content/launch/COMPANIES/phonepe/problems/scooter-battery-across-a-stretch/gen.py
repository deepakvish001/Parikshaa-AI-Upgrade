import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
B = 10**9
if kind == "small":
    cap = rng.randint(1, 8); m = 8
elif kind == "tiny":
    cap = rng.randint(1, 2); m = 3
elif kind == "roomy":
    cap = 100; m = 6
elif kind == "mixed":
    cap = rng.randint(5, 20); m = 30
elif kind == "drift":
    cap = B; m = 1000
elif kind == "huge":
    cap = B; m = B
else:
    cap = rng.choice([10, 1000, 10**6]); m = cap
def value():
    if kind == "drift":
        return rng.randint(-20, 1000) if rng.random() < 0.5 else rng.randint(-1000, 20)
    return rng.randint(-m, m)
print(n, q, cap)
print(*[value() for _ in range(n)])
wide = kind in ("huge", "drift", "other") and n > 1000
for j in range(q):
    last = j == q - 1
    if not last and rng.random() < (0.15 if wide else 0.35):
        print(1, rng.randint(1, n), value())
        continue
    if wide:
        l, r = rng.randint(1, 20), rng.randint(n - 20, n)
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    print(2, l, r, rng.choice([0, cap, rng.randint(0, cap)]))
