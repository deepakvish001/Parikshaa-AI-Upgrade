import random
import sys

# Args: seed n k q kind
# kind: any, late (questions near the end), hot (draws aimed below k)
#       edge  = every p is k or k+1; questions at and just before the arrival
#       early = questions about moments t <= 2k
#       all   = every later photo replaces a frame; questions anywhere
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, q, kind = A[1], A[2], A[3], A[4]
print(n, k, q)
if kind == "hot":
    r = [(rng.randint(0, k - 1) + rng.randint(0, 1000) * i) for i in range(k + 1, n + 1)]
    r = [x if x <= 10**9 else x % i for x, i in zip(r, range(k + 1, n + 1))]
elif kind == "edge":
    r = [rng.choice((k - 1, k)) % i for i in range(k + 1, n + 1)]
elif kind == "all":
    r = [rng.randrange(k) for _ in range(k + 1, n + 1)]
else:
    r = arr(n - k, 0, 10**9)
print(*r)
for _ in range(q):
    if kind == "edge":
        i = rng.randint(min(n, k + 1), n)
        print(i - rng.randint(0, 1) if i > 1 else 1, k)
    elif kind == "early":
        print(rng.randint(1, min(n, 2 * k)), rng.randint(1, k))
    elif kind == "late" or kind == "hot":
        print(rng.randint(max(1, n - n // 50), n), rng.randint(1, k))
    else:
        print(rng.randint(1, n), rng.randint(1, k))
