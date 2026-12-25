import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, N, k, q, top = A[1], A[2], A[3], A[4], A[5]
w = arr(k + 1, 0, top)
w[0] = rng.randint(1, top)
if kind == "last":
    # only the largest pour
    w = [w[0]] + [0] * (k - 1) + [rng.randint(1, top)]
elif kind == "dry":
    # the tap never works
    w = [w[0]] + [0] * k
elif kind == "ones":
    w = [1] * (k + 1)
elif kind == "slow":
    # fair on average: losing one drop is as strong as all pours
    w[0] = max(1, sum(j * w[j] for j in range(k + 1)))
    while w[0] > 10**6:
        w = [w[0]] + [x // 2 for x in w[1:]]
        w[0] = max(1, sum(j * x for j, x in enumerate(w) if j))
elif kind == "gaps":
    w = [w[0]] + [x if rng.random() < 0.3 else 0 for x in w[1:]]
elif kind == "zero":
    w[k] = 0
elif kind == "power":
    N = 2 ** (N.bit_length() - 1)
s = [rng.randint(1, N - 1) for _ in range(q)]
s[0] = 1
if q > 1:
    s[1] = N - 1
if q > 2 and N > 3:
    s[2] = rng.randint(max(1, N - k - 1), N - 1)
print(N, k, q)
print(*w)
print(*s)
