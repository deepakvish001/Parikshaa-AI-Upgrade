import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def valid_run(length, w100, w200):
    out, f, h = [], 0, 0
    for _ in range(length):
        choice = [50]
        if f >= 1:
            choice += [100] * w100
        if (h >= 1 and f >= 1) or f >= 3:
            choice += [200] * w200
        note = rng.choice(choice)
        if note == 50:
            f += 1
        elif note == 100:
            f, h = f - 1, h + 1
        elif h:
            f, h = f - 1, h - 1
        else:
            f -= 3
        out.append(note)
    return out


if kind == "rand":
    a = [rng.choice([50, 50, 100, 200]) for _ in range(n)]
elif kind == "many50":
    a = [rng.choice([50, 50, 50, 50, 100, 200]) for _ in range(n)]
elif kind == "good":
    a = valid_run(n, 1, 1)
elif kind == "good200":
    a = valid_run(n, 1, 4)
elif kind == "all50":
    a = [50] * n
elif kind == "none":
    a = [rng.choice([100, 200]) for _ in range(n)]
elif kind == "two":
    a = [rng.choice([50, 100]) for _ in range(n)]
elif kind == "no100":
    a = [rng.choice([50, 50, 50, 200]) for _ in range(n)]
elif kind == "trap":
    block = [50, 50, 50, 100, 200, 50, 100, 100]
    a = [block[i % len(block)] for i in range(n)]
    for _ in range(max(1, n // 50)):
        a[rng.randrange(n)] = rng.choice([50, 100, 200])
elif kind == "late":
    half = n // 2
    a = [50] * half + [rng.choice([100, 200, 200]) for _ in range(n - half)]
else:
    a = []
    while len(a) < n:
        a += [50] * rng.randint(1, 40) + [rng.choice([100, 200]) for _ in range(rng.randint(1, 30))]
    a = a[:n]
print(n)
print(*a)
