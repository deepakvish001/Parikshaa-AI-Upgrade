# Args: seed, sizes..., [mode]. Modes for anti tests: over, tight, returns, crowd, blocks
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 3:
    n, mode = A[1], A[3]
    if mode in ("over", "tight"):
        # the chairs needed are m + family changes
        family = []
        need = 0
        f = 0
        goal = n + 1 if mode == "over" else n
        while need < goal:
            if not family or (need + 2 <= goal and rng.random() < 0.5):
                f += 1
                need += 1 if not family else 2
            else:
                need += 1
            family.append(f)
        want = [rng.randint(1, n) for _ in family]
    elif mode == "returns":
        family = [1 + (i // 3) % 2 for i in range(n // 2)]
        want = sorted(rng.randint(1, n) for _ in family)
    elif mode == "crowd":
        family = list(range(1, n // 3))
        want = [n] * len(family)
    else:
        family = []
        f = 0
        while len(family) < n * 3 // 4:
            f += 1
            family += [f] * rng.randint(20, 80)
        want = [rng.randint(1, n) for _ in family]
    print(n, len(family))
    print(*family)
    print(*want)
    sys.exit()

top, fams = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
m = rng.randint(1, max(1, (n + 1) // 2))
family = [rng.randint(1, fams) for _ in range(m)]
want = [rng.randint(1, n) for _ in range(m)]
if A[0] >= 50:
    n, m = 2000, 1000
    family = list(range(1, m + 1))
    want = [rng.randint(1, n) for _ in range(m)]
print(n, m)
print(*family)
print(*want)
