import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = n > 1000
hi = 10**6 if big else 4
s = [0] * n
b = [0] * n
if kind == "random":
    s = arr(n, 0, hi)
    b = arr(n, 0, hi)
    if sum(s) > sum(b):
        s, b = b, s
elif kind == "tight":
    s = arr(n, 0, hi)
    b = s[:]
    rng.shuffle(b)
elif kind == "sparse":
    for _ in range(rng.randint(1, 3)):
        s[rng.randrange(n)] += rng.randint(1, hi)
    left = sum(s)
    while left > 0:
        j = rng.randrange(n)
        v = min(left, rng.randint(1, hi), hi - b[j])
        b[j] += v
        left -= v
elif kind == "opposite":
    part = max(1, n // 5)
    shift = rng.randrange(n)
    for i in range(part):
        s[(shift + i) % n] = hi
        b[(shift + i + n // 2) % n] = hi
elif kind == "seam":
    part = max(1, n // 6)
    for i in range(part):
        s[i] = hi
        b[n - 1 - i] = hi
    if n > 2:
        s[n - 1], b[n - 1] = s[n - 1], b[n - 1]
elif kind == "short":
    s = arr(n, 0, hi)
    b = arr(n, 0, hi)
    if sum(s) <= sum(b):
        s, b = b, s
    if sum(s) == sum(b):
        s[0] = min(hi, s[0] + 1)
        b[0] = max(0, b[0] - 1)
elif kind == "full":
    s = [hi] * n
    b = [hi] * n
    k = n // 2
    s = [hi if i < k else 0 for i in range(n)]
    b = [hi if i >= k else 0 for i in range(n)]
elif kind == "same":
    s = [hi] * n
    b = [hi] * n
print(n)
print(*s)
print(*b)
