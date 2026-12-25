import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
K = A[3]
q = A[4]
if kind == "random":
    w = arr(n, 1, K)
elif kind == "ones":
    w = [1] * n
elif kind == "full":
    w = [K] * n
elif kind == "halves":
    w = [rng.choice([max(1, K // 2), max(1, (K + 1) // 2), max(1, K // 2 + 1)]) for _ in range(n)]
elif kind == "bigsmall":
    w = [rng.choice([1, K]) for _ in range(n)]
else:
    w = arr(n, 1, max(1, K // 3))
def value():
    if kind == "ones":
        return rng.choice([1, 1, 1, K])
    if kind == "bigsmall":
        return rng.choice([1, K, K - 1 or 1])
    if kind == "small":
        return rng.randint(1, max(1, K // 3))
    return rng.randint(1, K)
print(n, K, q)
print(*w)
large = n > 1000
whole, head = sum(w), sum(w[:100])
for j in range(q):
    l = rng.randint(1, n)
    if large and rng.random() < 0.8:
        l = rng.randint(1, max(1, n // 50))
    if j < q - 1 and rng.random() < (0.1 if large else 0.4):
        print(1, rng.randint(1, n), value())
        continue
    if large:
        total = max(1, (n - l + 1) * head // (100 * K))
        t = rng.choice([total, total + rng.randint(0, total), rng.randint(1, min(n, total)), n])
    else:
        t = rng.randint(1, min(n, (n - l + 1) * (whole // n + 1) // K + 2))
    print(2, l, max(1, min(n, t)))
