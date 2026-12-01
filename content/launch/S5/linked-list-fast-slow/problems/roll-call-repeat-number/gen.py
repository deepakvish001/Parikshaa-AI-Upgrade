# Args: seed t nlo nhi [mode]. Prints one test: t boxes, each with n in nlo..nhi and n + 1 slips.
# Exactly one roll number d appears k >= 2 times; the other n + 1 - k slips hold different numbers.
# Modes: random (k is 2 to 5, sometimes more), twice (k = 2: every number 1..n appears), many (k is large),
#        fix1 (slip 1 holds 1 or is on a small loop through slip 1, and d != 1),
#        late (k = 2 and the two copies are the last two slips: the pair check runs to the end).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def make(n):
    if mode == "fix1":
        n = max(n, 4)
        d = rng.randint(2, n)
        if rng.random() < 0.5:
            fixed = {1: 1}  # slip 1 holds 1: a loop of one slip
        else:
            j = rng.choice([v for v in range(2, n + 1) if v != d])
            fixed = {1: j, j: 1}  # slips 1 and j point at each other
        free_pos = [i for i in range(1, n + 2) if i not in fixed]
        k = rng.randint(2, min(len(free_pos), 5))
        pool = [v for v in range(1, n + 1) if v != d and v not in fixed.values()]
        rng.shuffle(pool)
        vals = [d] * k + pool[:len(free_pos) - k]
        rng.shuffle(vals)
        a = [0] * (n + 2)
        for i, v in fixed.items():
            a[i] = v
        for i, v in zip(free_pos, vals):
            a[i] = v
        return a
    if mode in ("twice", "late"):
        k = 2
    elif mode == "many":
        k = rng.randint(max(2, (n + 1) // 2), n + 1)
    else:
        k = rng.randint(2, min(n + 1, 5)) if rng.random() < 0.8 else rng.randint(2, n + 1)
    d = rng.randint(1, n)
    others = [v for v in range(1, n + 1) if v != d]
    rng.shuffle(others)
    if mode == "late":
        return [0] + others[:n - 1] + [d, d]
    slips = [d] * k + others[:n + 1 - k]
    rng.shuffle(slips)
    return [0] + slips


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    a = make(n)
    n = len(a) - 2
    lines.append(str(n))
    lines.append(" ".join(map(str, a[1:])))
print("\n".join(lines))
