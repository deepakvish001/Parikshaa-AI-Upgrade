import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
a = list(range(1, n + 1))
if kind == "random":
    rng.shuffle(a)
elif kind == "reversed":
    a.reverse()
elif kind in ("blocks", "small_blocks"):
    size = 4 if kind == "small_blocks" else 300
    i = 0
    while i < n:
        j = min(n, i + rng.randint(1, size))
        part = a[i:j]
        rng.shuffle(part)
        a[i:j] = part
        i = j
elif kind == "swaps":
    for _ in range(max(1, n // 5)):
        i = rng.randrange(n - 1)
        a[i], a[i + 1] = a[i + 1], a[i]
elif kind == "from_two":
    a = a[1:] + [1]
elif kind == "last_first":
    a = [a[-1]] + a[:-1]
print(*a)
