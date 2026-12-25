import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
ops = "+*^"
def formula(leaves, leaf, weights):
    out = []
    height = 0
    used = 0
    while used < leaves or height > 1:
        if used < leaves and (height < 2 or rng.random() < 0.5):
            out.append(str(leaf()))
            used += 1
            height += 1
        else:
            out.append(rng.choices(ops, weights)[0])
            height -= 1
    return out
def tower(k, leaf):
    return [str(leaf()) for _ in range(k)] + ["^"] * (k - 1)
if kind == "small":
    m = rng.randint(1, 200)
    t = formula(rng.randint(1, 8), lambda: rng.randint(1, 9), [1, 1, 3])
elif kind == "tower":
    m = rng.choice([2 ** rng.randint(1, 8), 3 ** rng.randint(1, 5), 72, 100, 180, 200])
    t = tower(rng.randint(2, 6), lambda: rng.choice([1, 2, 2, 3, 6, 10]))
    if rng.random() < 0.5:
        t += [str(rng.randint(1, 9)), rng.choice(ops[:2])]
elif kind == "mix":
    m = rng.choice([64, 96, 128, 162, 243, 360, 1, 2])
    t = formula(rng.randint(2, 14), lambda: rng.choice([1, 2, 3, 4, 6, 8, 63, 64, 65, 1000]), [2, 2, 3])
elif kind == "random":
    m = rng.choice([rng.randint(5 * 10**8, 10**9), 2**29, 3**18, 720720000, 999999937])
    t = formula(25000, lambda: rng.randint(1, 10**9), [1, 1, 1])
elif kind == "powers":
    m = rng.choice([999999937, 536870912, 720720000])
    t = [str(10**9)]
    for _ in range(24999):
        t += [str(rng.randint(2, 10**9)), "^"]
elif kind == "deep":
    m = rng.choice([999999937, 2 * 499999993, 387420489])
    t = tower(25000, lambda: rng.randint(2, 10**9))
elif kind == "bigexp":
    m = rng.choice([999999937, 999999929, 999999893])
    t = [str(rng.randint(2, 10**9)), str(rng.choice([10**9, 999999935, 999999000])), "^"]
    for _ in range(20):
        t += [str(rng.randint(2, 10**9)), rng.choice("*+")]
else:
    m = rng.choice([1, 2, 10**9])
    t = tower(25000, lambda: rng.choice([1, 2, 10**9]))
print(m, len(t))
print(*t)
