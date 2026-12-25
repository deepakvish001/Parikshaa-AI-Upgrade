import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
full = 2**31 - 1
for _ in range(t):
    if kind == "small":
        i = rng.randint(0, 5)
        j = rng.randint(i, 6)
        old = rng.randint(0, 127)
    elif kind == "wide":
        i = rng.randint(0, 1)
        j = rng.randint(29, 30)
        old = rng.randint(0, full)
    elif kind == "top":
        j = 30
        i = rng.randint(20, 30)
        old = rng.randint(2**30, full)
    elif kind == "one_day":
        i = j = rng.randint(0, 30)
        old = rng.choice([0, full, rng.randint(0, full)])
    else:
        i = rng.randint(0, 30)
        j = rng.randint(i, 30)
        old = rng.choice([full, rng.randint(0, full)]) if kind != "full_old" else full
    width = j - i + 1
    if kind == "zero_plan":
        new = 0
    elif kind == "leading_zero":
        new = rng.randint(0, (1 << max(width - 2, 0)) - 1)
    else:
        new = rng.randint(0, (1 << width) - 1)
    print(old, new, i, j)
