import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
k = rng.randint(1, n - 1)
if kind == "half":
    n += n % 2
    k = n // 2
elif kind == "split":
    n += n % 2
    k = 2
elif kind == "one":
    k = 1
elif kind == "many":
    g = rng.choice([x for x in (2, 4, 5, 10, 100, 1000) if n % x == 0] or [1])
    k = g * rng.randint(1, max(1, n // g - 1)) % n or g
belt = [rng.choice("UD") for _ in range(n)]
if kind != "any":
    # make every circle even, so the answer exists
    seen = [False] * n
    for s in range(n):
        at, circle = s, []
        while not seen[at]:
            seen[at] = True
            circle.append(at)
            at = (at + k) % n
        if sum(belt[x] == "D" for x in circle) % 2:
            belt[circle[-1]] = "U" if belt[circle[-1]] == "D" else "D"
if kind in ("max", "one"):
    c = arr(n, 10**5 - 5, 10**5)
else:
    c = arr(n, 1, 9 if n <= 20 else 10**5)
print(n, k)
print("".join(belt))
print(*c)
