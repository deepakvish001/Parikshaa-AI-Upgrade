import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = {"one": 1, "full": n, "half": max(1, n // 2)}.get(kind) or rng.randint(1, max(1, n // 2))


def smudge(notes, share):
    return [0 if rng.random() < share else x for x in notes]


if kind == "all":
    d = rng.randint(1, 20)
    song, tune = [30 + d] * n, [30] * m
elif kind == "down":
    song, tune = [1] * n, [50] * m
elif kind == "blank":
    song, tune = arr(n, 0, 50), [0] * m
elif kind == "silent":
    song, tune = [0] * n, arr(m, 0, 50)
elif kind in ("far", "half"):
    # two levels of huge differences: the products pass 32 bits
    a = [rng.choice([1, 50]) for _ in range(2)]
    song = smudge([50] * n, 0.0 if kind == "half" else 0.1)
    tune = [1] * m
    for i in range(0, n, max(1, n // 7)):
        song[i] = a[0]
elif kind == "blip":
    # one note of a very long tune is off by 1: the two products differ only in their last digits
    song, tune = [50] * n, [1] * m
    song[n // 2 + rng.randint(-5, 5)] = 49
elif kind == "tiny":
    song = [rng.choice([0, 1, 2, 3]) for _ in range(n)]
    tune = [rng.choice([0, 1, 2]) for _ in range(min(m, 3))]
    m = len(tune)
elif kind == "random":
    song, tune = arr(n, 0, 50), arr(m, 0, 50)
else:
    # a periodic song, so that the tune fits at many starts, higher and lower
    base = [rng.randint(10, 30) for _ in range(rng.randint(1, 4))]
    lift = [rng.randint(-9, 9) for _ in range(3)]
    block = max(1, m + rng.randint(0, 3))
    song = [base[(i % block) % len(base)] + lift[(i // block) % 3] for i in range(n)]
    tune = [base[j % len(base)] for j in range(m)]
    song = smudge(song, rng.choice([0.0, 0.1, 0.3]))
    tune = smudge(tune, rng.choice([0.0, 0.2, 0.5]))
    if rng.random() < 0.5:
        i = rng.randrange(n)
        song[i] = rng.randint(1, 50)
print(n, m)
print(*song)
print(*tune)
