import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n k top [mode]. top = 0 gives all different apps, else apps in 1..top.
# mode (top is ignored): "tail" pairs only at the very end; "ties" many equal shortest
# stretches; "flood" one app fills most of the screen; "shrink" a wide answer early
# and a much shorter one later.


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, top = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
print(n, k)
if mode == "tail":
    pairs = [a for a in range(1, k + 1) for _ in range(2)]
    rng.shuffle(pairs)
    print(*([a for a in range(k + 1, k + 1 + n - 2 * k)] + pairs))
elif mode == "ties":
    lead = rng.randint(1, 50)
    block = [a for a in range(1, k + 3) for _ in range(2)]
    body = [100000 - i for i in range(lead)]
    while len(body) < n:
        body += block
    print(*body[:n])
elif mode == "flood":
    out = [1] * n
    for app in range(2, k + 1):
        for at in rng.sample(range(n // 2, n), 2):
            out[at] = app
    print(*out)
elif mode == "shrink":
    out = list(range(1, n + 1))
    # wide: the two copies of each app are n // 4 apart
    for app in range(1, k + 1):
        out[app - 1] = out[n // 4 + app - 1] = app
    at = rng.randint(n // 2, n - 2 * k - 10)
    for i in range(k):
        out[at + 2 * i] = out[at + 2 * i + 1] = n - i
    print(*out)
elif top == 0:
    print(*perm(n))
else:
    print(*arr(n, 1, top))
