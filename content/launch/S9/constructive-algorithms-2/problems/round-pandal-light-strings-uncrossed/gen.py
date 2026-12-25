import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 4 if n <= 8 else 10**9


def fix(d):
    if sum(d) % 2:
        i = max(range(n), key=lambda j: d[j])
        d[i] -= 1
    top = max(range(n), key=lambda j: d[j])
    rest = sum(d) - d[top]
    if d[top] > rest:
        d[top] = rest
    return d


if kind == "good":
    d = fix([rng.randint(0, big) for _ in range(n)])
elif kind == "small":
    d = fix([rng.randint(1, 3) for _ in range(n)])
elif kind == "equal":
    v = rng.randint(1, big)
    if n % 2 and v % 2:
        v -= 1
    d = [v] * n
elif kind == "full":
    d = [big] * n
    if n % 2 and big % 2:
        d[-1] -= 1
elif kind == "half":
    d = [rng.randint(0, big // max(1, n)) for _ in range(n)]
    top = rng.randrange(n)
    d[top] = 0
    d[top] = sum(d)
elif kind == "nearhalf":
    d = [rng.randint(1, big // max(1, n) + 1) for _ in range(n)]
    top = rng.randrange(n)
    d[top] = 0
    d[top] = max(0, sum(d) - 2)
elif kind == "over":
    d = [rng.randint(0, big // max(1, n)) for _ in range(n)]
    top = rng.randrange(n)
    d[top] = 0
    d[top] = sum(d) + 2
elif kind == "odd":
    d = fix([rng.randint(1, big - 1) for _ in range(n)])
    low = min(range(n), key=lambda j: d[j])
    d[low] += 1
elif kind == "zeros":
    d = [0] * n
elif kind == "sparse":
    d = [rng.randint(1, big) if rng.random() < 0.3 else 0 for _ in range(n)]
    d = fix(d)
elif kind == "twobig":
    d = [1] * n
    i, j = rng.sample(range(n), 2)
    d[i] = d[j] = big
    d = fix(d)
elif kind == "ramp":
    step = big // n
    d = fix([(i + 1) * step + rng.randint(0, 1) for i in range(n)])
elif kind == "alternate":
    d = fix([big if i % 2 == 0 else rng.randint(0, 2) for i in range(n)])
else:
    d = [rng.randint(0, big) for _ in range(n)]
print(n)
print(*d)
