import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, amax, kind = A[1], A[2], A[3], A[4]
r = rng.randint
a = [r(1, amax) for _ in range(n)]
if kind == "equal":
    a = [amax] * n
elif kind == "rising":
    a.sort()
elif kind == "falling":
    a.sort(reverse=True)
elif kind == "spikes":
    a = [amax if r(1, 40) == 1 else 1 for _ in range(n)]
elif kind == "blocks":
    a = [amax if i < n // 2 else 1 for i in range(n)]
elif kind == "middle":
    a = [amax if n // 3 <= i < n // 3 + max(1, n // 50) else r(1, max(1, amax // 100)) for i in range(n)]
elif kind == "waves":
    a = [max(1, amax * abs(i % 97 - 48) // 48) for i in range(n)]
elif kind == "two":
    a = [rng.choice([1, amax]) for _ in range(n)]
elif kind == "pairs":
    a = [amax if i % 2 else 1 for i in range(n)]
print(n, k)
print(*a)
