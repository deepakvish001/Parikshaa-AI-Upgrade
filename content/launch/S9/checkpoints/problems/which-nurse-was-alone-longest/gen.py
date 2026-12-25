import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def one(hi, length):
    s = rng.randint(0, hi - 1)
    return (s, min(hi, s + rng.randint(1, length)))
if kind == "tiny":
    v = [one(12, 8) for _ in range(n)]
elif kind == "nested":
    v = [(0, 40)] + [one(40, 5) for _ in range(n - 1)]
    rng.shuffle(v)
elif kind == "same":
    v = [one(30, 10)] * n
elif kind == "touch":
    v = [(5 * i, 5 * i + 5) for i in range(n)]
    rng.shuffle(v)
elif kind == "large":
    v = [one(10**9, 10**5) for _ in range(n)]
elif kind == "wide":
    v = [one(10**9, 10**9) for _ in range(n)]
elif kind == "stairs":
    v = [(3 * i, 3 * i + 5) for i in range(n)]
    rng.shuffle(v)
else:
    v = [(i, 10**9 - i) for i in range(n)]
    rng.shuffle(v)
print(n)
for s, e in v:
    print(s, e)
