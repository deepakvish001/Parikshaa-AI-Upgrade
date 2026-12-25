import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
B = 10**9
if kind == "small":
    c = rng.randint(1, 10)
    e = rng.randint(0, c)
    k = rng.randint(1, 12)
    a = arr(n, -c - 1, c + 1)
elif kind == "tiny":
    c = rng.randint(8, 20)
    e = rng.randint(0, c)
    k = rng.randint(2, 60)
    a = arr(n, -3, 3)
elif kind == "zero":
    c = rng.randint(3, 12)
    e = rng.randint(0, c)
    k = rng.randint(1, 30)
    a = arr(n - 1, -5, 5)
    a.append(-sum(a))
    n = len(a)
elif kind == "drift":
    c = rng.randint(30, 60)
    e = rng.randint(0, c)
    k = rng.randint(1, 80)
    d = rng.choice([1, -1])
    a = []
    for i in range(n - 1):
        a.append(rng.randint(-4, 4))
    a.append(d - sum(a))
elif kind == "once":
    c = rng.randint(2, 30)
    e = rng.randint(0, c)
    k = 1
    a = arr(n, -c, c)
elif kind in ("slowup", "slowdown"):
    c = B
    e = rng.randint(0, 100) if kind == "slowup" else B - rng.randint(0, 100)
    k = 10**12
    a = [rng.randint(1, 1000) for _ in range(n // 2)]
    a = a + [-v for v in a]
    rng.shuffle(a)
    while len(a) < n:
        a.append(0)
    a[rng.randrange(len(a))] += 1 if kind == "slowup" else -1
elif kind in ("dipup", "dipdown"):
    c = B
    e = rng.randint(0, c)
    k = rng.choice([10**12, 999999999999])
    s = 1 if kind == "dipup" else -1
    a = [s * B] * (n - 1) + [-s * rng.randint(1, B // 2)]
elif kind == "huge":
    c = B
    e = rng.randint(0, c)
    k = 10**12
    s = rng.choice([1, -1])
    a = [s * B] * n
elif kind == "random":
    c = rng.randint(1, B)
    e = rng.randint(0, c)
    k = rng.randint(1, 10**12)
    a = arr(n, -B, B)
elif kind == "walk":
    c = B
    e = rng.randint(0, c)
    k = rng.randint(1, 10**6)
    a = arr(n, -10**5, 10**5)
elif kind == "cancel":
    c = B
    e = rng.randint(0, c)
    k = 10**12
    a = [rng.randint(1, B) for _ in range(n // 2)]
    a = a + [-v for v in reversed(a)]
    while len(a) < n:
        a.append(0)
elif kind == "exact":
    c = 10**6
    e = 0
    d = rng.choice([1, 2, 5])
    k = c // d + rng.choice([-1, 0, 1])
    a = [d + 100] + [0] * (n - 2) + [-100] if n > 1 else [d]
print(len(a), c, e, k)
print(*a)
