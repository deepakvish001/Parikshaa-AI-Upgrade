import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, m, style = A[1], A[2], A[3], A[4]
print(n, d, m)
if style == "flat":
    print(*arr(n, 500, 502))
elif style == "walk":
    x, out = 10**6, []
    for _ in range(n):
        x += rng.randint(-3, 3)
        out.append(x)
    print(*out)
else:
    print(*arr(n, 1, style == "big" and 10**9 or 9))
