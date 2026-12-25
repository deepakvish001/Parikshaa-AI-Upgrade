import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
k = A[1]
big = A[3] if len(A) > 3 else 6


def emit(a, b):
    print(len(a))
    print(*a)
    print(*b)


def walk(a, steps):
    cur = a[:]
    for _ in range(steps):
        ok = [p for p in range(k) if all(cur[i] >= 1 for i in range(k) if i != p)]
        if not ok:
            break
        p = rng.choice(ok)
        cur = [cur[i] + k - 1 if i == p else cur[i] - 1 for i in range(k)]
    return cur


def plan(a, m):
    picks = [max(0, (m - a[i] + k - 1) // k) for i in range(k)]
    extra = m - sum(picks)
    if extra < 0:
        return None
    for i in range(k):
        picks[i] += extra // k + (1 if i < extra % k else 0)
    return [a[i] - m + k * picks[i] for i in range(k)]


if kind == "walk":
    a = [rng.randint(0, big) for _ in range(k)]
    emit(a, walk(a, rng.randint(0, 2 * big)))
elif kind == "shuffle":
    a = [rng.randint(0, big) for _ in range(k)]
    b = a[:]
    rng.shuffle(b)
    emit(a, b)
elif kind == "free":
    a = [rng.randint(0, big) for _ in range(k)]
    cuts = sorted(rng.randint(0, sum(a)) for _ in range(k - 1))
    b = [y - x for x, y in zip([0] + cuts, cuts + [sum(a)])]
    emit(a, b)
elif kind == "sum":
    a = [rng.randint(0, big) for _ in range(k)]
    b = [x + k for x in a]
    emit(a, b)
elif kind == "plan":
    while True:
        a = [rng.randint(0, big) for _ in range(k)]
        m = rng.randint(1, 2 * big)
        b = plan(a, m)
        if b is not None and min(b) >= 0 and max(b) <= 100000:
            break
    emit(a, b)
elif kind == "same":
    a = [rng.randint(0, 100000) for _ in range(k)]
    emit(a, a[:])
else:
    # big feasible cases, or with two empty bins (kind "stuck")
    m = 100000 - k
    while True:
        if kind == "tight":
            a = [i + 1 for i in range(k)]
            rng.shuffle(a)
        else:
            a = [rng.randint(min(k, 80000), 90000) for _ in range(k)]
        if kind == "stuck":
            a[0] = 0
            a[1] = 0
        if kind == "one":
            a[rng.randrange(k)] = 0
        b = plan(a, m)
        if b is not None and max(b) <= 100000:
            break
        m -= 997
    emit(a, b)
