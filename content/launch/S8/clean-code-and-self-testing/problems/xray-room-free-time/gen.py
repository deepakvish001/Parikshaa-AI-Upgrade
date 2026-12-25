import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
top = 10**9
if mode == "apart":
    print(n, 0, top)
    spots = list(range(n))
    rng.shuffle(spots)
    for i in spots:
        print(i * 9000 + 1, i * 9000 + 1 + rng.randint(1, 8000))
else:
    hi = A[3]
    a = rng.randint(0, hi // 3)
    b = rng.randint(a + 1, hi)
    print(n, a, b)
    size = max(1, hi // (n + 1))
    for _ in range(n):
        l = rng.randint(0, hi - 1)
        r = min(hi, l + rng.randint(1, size * (3 if mode == "mix" else 1)))
        print(l, r)
