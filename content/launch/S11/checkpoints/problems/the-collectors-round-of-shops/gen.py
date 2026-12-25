import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
if kind == "tiny":
    a = [rng.randint(-3, 3) for _ in range(n)]
elif kind == "zeros":
    a = [rng.choice([0, 0, 1, -1]) for _ in range(n)]
elif kind == "balanced":
    a = [rng.randint(1, 5) for _ in range(n // 2)]
    a += [-x for x in a] + [0] * (n - 2 * len(a))
    rng.shuffle(a)
elif kind == "gain":
    a = [rng.randint(-5, 9) for _ in range(n)]
elif kind == "loss":
    a = [rng.randint(-9, 4) for _ in range(n)]
elif kind == "large":
    a = [rng.randint(-B, B) for _ in range(n)]
elif kind == "rich":
    a = [B] * n
    for _ in range(rng.randint(0, 2)):
        a[rng.randrange(n)] = -B
elif kind == "allplus":
    a = [rng.randint(0, B) for _ in range(n)]
elif kind == "onedebt":
    a = [B] * (n - 1) + [-B]
    s = rng.randrange(n)
    a = a[s:] + a[:s]
elif kind == "debtlast":
    a = [1] * (n - 1) + [-(n - 1)]
elif kind == "wave":
    a = [B if (i * 7 // n) % 2 == 0 else -B for i in range(n)]
elif kind == "zig":
    a = [B if i % 2 == 0 else -B for i in range(n)]
print(n)
print(*a)
