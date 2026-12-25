import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 10**4
if kind == "small":
    h = [rng.randint(1, 4) for _ in range(n)]
    H = rng.randint(1, 8)
    R = H + rng.randint(0, 8)
elif kind == "ones":
    h = [1] * n
    H = rng.randint(1, 4)
    R = H + rng.randint(0, 4)
elif kind == "no_long":
    h = [rng.randint(1, 4) for _ in range(n)]
    H = R = rng.randint(4, 10)
elif kind == "all_long":
    h = [rng.randint(3, 6) for _ in range(n)]
    H, R = 2, rng.randint(6, 20)
elif kind == "blocked":
    h = [rng.randint(1, 5) for _ in range(n)]
    H, R = 3, 6
    h[rng.randrange(n)] = 7
elif kind == "open":
    h = [rng.randint(1, V) for _ in range(n)]
    H = R = 10**9
elif kind == "half":
    h = [rng.randint(1, V) for _ in range(n)]
    s = sum(h)
    H, R = s // 3, min(s * 2 // 3 + 1, 10**9)
elif kind == "tight":
    h = [V] * n
    H, R = V * (n // 4), V * (n // 2)
    H, R = max(1, min(H, 10**9)), max(1, min(R, 10**9))
elif kind == "narrow":
    h = [rng.randint(1, V) for _ in range(n)]
    H, R = 20000, 60000
elif kind == "low_h":
    h = [rng.randint(1, V) for _ in range(n)]
    H, R = 1, 10**9
else:
    h = [rng.randint(1, V) for _ in range(n)]
    H = rng.randint(1, 10**6)
    R = H + rng.randint(0, 10**6)
print(n, H, R)
print(*h)
