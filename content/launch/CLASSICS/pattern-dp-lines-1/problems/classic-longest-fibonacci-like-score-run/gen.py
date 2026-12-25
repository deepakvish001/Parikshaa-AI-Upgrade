import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**9
def from_set(s, size, hi):
    s = set(x for x in s if 1 <= x <= top)
    while len(s) < size:
        s.add(rng.randint(1, hi))
    return sorted(s)[:size]
if kind == "dense":
    a = list(range(1, n + 1))
elif kind == "random":
    a = from_set([], n, max(3 * n, 12))
elif kind == "spread":
    a = from_set([], n, top)
elif kind == "chains":
    s = []
    while len(s) < max(3, n * 3 // 4):
        x = rng.randint(1, 5 + n // 20)
        y = x + rng.randint(1, 5 + n // 20)
        for _ in range(rng.randint(3, 12)):
            if y > top or len(s) >= n:
                break
            s.append(x)
            x, y = y, x + y
        s = sorted(set(s))
    a = from_set(s, n, max(4 * n, 40))
elif kind == "fib":
    x, y = 1 + rng.randint(0, 3), 5 + rng.randint(0, 3)
    s = []
    while x <= top and len(s) < n:
        s.append(x)
        x, y = y, x + y
    a = from_set(s, n, top)
elif kind == "multiples":
    a = [7 * i for i in range(1, n + 1)]
elif kind == "none":
    a = [2 * i + 1 for i in range(n)]
else:
    a = [top - 3 * (n - i) for i in range(n)]
print(len(a))
print(*a)
