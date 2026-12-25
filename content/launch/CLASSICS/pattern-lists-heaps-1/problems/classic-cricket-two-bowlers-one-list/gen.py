import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k, m = (n + 1) // 2, n // 2
if kind == "equal":
    s, p = [7] * k, [7] * m
elif kind == "few":
    s, p = sorted(arr(k, 1, 3)), sorted(arr(m, 1, 3))
elif kind == "pacerslow":
    s, p = sorted(arr(k, 500001, 10**6)), sorted(arr(m, 1, 500000))
elif kind == "pacerfast":
    s, p = sorted(arr(k, 1, 500000)), sorted(arr(m, 500001, 10**6))
elif kind == "zip":
    s, p = [2 * i + 1 for i in range(k)], [2 * i + 2 for i in range(m)]
elif kind == "small":
    s, p = sorted(arr(k, 1, 20)), sorted(arr(m, 1, 20))
else:
    s, p = sorted(arr(k, 1, 10**6)), sorted(arr(m, 1, 10**6))
p.reverse()
out = [0] * n
out[0::2] = s
out[1::2] = p
print(n)
print(*out)
