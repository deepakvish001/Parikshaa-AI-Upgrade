import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, D, kind = A[1], A[2], A[3]
birds = []


def arc(start, length):
    a = (start - 1) % D + 1
    return (a, (start + length - 2) % D + 1)


if kind == "random":
    birds = [(rng.randint(1, D), rng.randint(1, D)) for _ in range(n)]
elif kind == "short":
    birds = [arc(rng.randint(1, D), rng.randint(1, max(1, 2 * D // max(1, n)))) for _ in range(n)]
elif kind in ("ring", "odd", "chain"):
    m = n
    if kind == "odd" and m % 2 == 0:
        m -= 1
    if kind == "ring" and m % 2 == 1:
        m -= 1
    m = max(1, m)
    step = D // m
    shift = rng.randrange(D)
    for i in range(m):
        length = step + 1
        if i == m - 1:
            length = D - step * (m - 1) + 1
        if kind == "chain" and i == m - 1:
            length = D - step * (m - 1)
        birds.append(arc(shift + 1 + i * step, max(1, min(D, length))))
    while len(birds) < n:
        birds.append(birds[0] if False else arc(rng.randint(1, D), 1))
elif kind in ("long", "longbad"):
    birds = [arc(2, D - 1)]
    step = max(1, (D - 1) // max(1, n - 1))
    for i in range(n - 1):
        birds.append(arc(2 + i * step, max(1, step - 1)))
    if kind == "longbad" and n > 2:
        birds[-1] = birds[1]
elif kind == "apart":
    step = max(1, D // n)
    birds = [arc(1 + (i * step) % D, max(1, step - 1)) for i in range(n)]
elif kind == "twins":
    step = max(2, D // max(1, n // 2))
    shift = rng.randrange(D)
    for i in range(n // 2):
        birds.append(arc(shift + i * step, step - 1))
        birds.append(arc(shift + i * step, step - 1))
    while len(birds) < n:
        birds.append(arc(shift + D - 1, 1))
    birds = birds[:n]
rng.shuffle(birds)
print(len(birds), D)
for p in birds:
    print(*p)
