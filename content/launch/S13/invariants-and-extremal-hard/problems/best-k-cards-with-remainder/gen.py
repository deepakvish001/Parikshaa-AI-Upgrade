import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, m, hi, kind = A[1:6]
r = rng.randrange(m)
if k > n:
    k = n
if kind == "far":
    # the top cards leave 0 and the others leave 1: m - 1 swaps are the only way
    a = [m * rng.randint(hi // 2 // m + 1, hi // m) for _ in range(k)]
    a += [m * rng.randint(-hi // m + 1, hi // 2 // m - 1) + 1 for _ in range(n - k)]
    r = m - 1
elif kind == "near":
    # many cards with remainders 0 and 1 and one far better card of another remainder
    a = [m * rng.randint(hi // 2 // m + 1, hi // m) for _ in range(k)]
    a += [m * (hi // 2 // m) + 1 - m * rng.randint(0, 2) for _ in range(n - k)]
    for _ in range(max(1, n // 6)):
        a[rng.randrange(k, n) if n > k else 0] = rng.randint(-hi, 0)
    r = rng.randint(m // 2, m - 1)
elif kind == "same":
    # one common remainder: often impossible
    c = rng.randrange(m)
    a = [m * rng.randint(-hi // m + 1, hi // m - 1) + c for _ in range(n)]
    r = rng.choice([c * k % m, c * k % m, rng.randrange(m)])
elif kind == "negative":
    a = arr(n, -hi, -1)
elif kind == "even":
    # only even remainders for an even m, the wanted one may be odd
    a = [2 * rng.randint(-hi // 2, hi // 2) for _ in range(n)]
elif kind == "top":
    a = [hi - rng.randint(0, 5) for _ in range(n)]
else:
    a = arr(n, -hi, hi)
a = [max(-10**9, min(10**9, x)) for x in a]
rng.shuffle(a)
print(n, k, m, r)
print(*a)
