import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
have = [0] * n
need = [0] * n
if kind in ("tiny", "units"):
    total = rng.randint(1, 6 if kind == "tiny" else 9)
    for _ in range(total):
        have[rng.randrange(n)] += 1
        need[rng.randrange(n)] += 1
elif kind == "one_source":
    total = min(n, 9) if n < 50 else 10**9
    have[rng.randrange(n)] = total
    for i in range(total if n < 50 else 0):
        need[rng.randrange(n)] += 1
    if n >= 50:
        need = [total // n] * n
        need[rng.randrange(n)] += total - sum(need)
elif kind == "two_groups":
    total = 8 if n < 50 else 10**9
    a = rng.randrange(n)
    b = (a + rng.choice([1, n // 2, n - 1])) % n
    have[a] += total
    need[b] += total // 2
    need[(b + n // 2) % n] += total - total // 2
elif kind == "rotate":
    k = rng.randint(1, max(1, n // 3))
    have = [rng.randint(0, 3 if n < 50 else 10**9) for _ in range(n)]
    if n < 50:
        have = [rng.choice([0, 0, 1, 2]) for _ in range(n)]
    need = have[-k:] + have[:-k]
elif kind == "opposite":
    half = n // 2
    for i in range(half // 2 if half > 1 else 1):
        have[i] = 10**9 if n >= 50 else 1
        need[(i + half) % n] = have[i]
elif kind == "wrap":
    # everyone starts at the end of the numbering and is wanted at its start
    reach = max(1, n // 10)
    for i in range(reach):
        have[n - 1 - i] = rng.randint(1, 10**9 if n >= 50 else 2)
    values = [have[n - 1 - i] for i in range(reach)]
    for i, v in enumerate(values):
        need[i % n] += v
elif kind == "full":
    have = [10**9] * n
    need = [10**9] * n
    cut = rng.randrange(n)
    for i in range(max(1, n // 4)):
        have[(cut + i) % n] = 0
        need[(cut + n // 2 + i) % n] = 0
    gap = sum(have) - sum(need)
    for i in range(n):
        if gap > 0 and need[i] == 0:
            need[i] = min(10**9, gap)
            gap -= need[i]
        elif gap < 0 and have[i] == 0:
            have[i] = min(10**9, -gap)
            gap += have[i]
    spare = sum(have) - sum(need)
    for i in range(n):
        if spare > 0:
            take = min(spare, have[i])
            have[i] -= take
            spare -= take
        elif spare < 0:
            take = min(-spare, need[i])
            need[i] -= take
            spare += take
else:
    top = 10**9 if n >= 50 else 3
    have = [rng.randint(0, top) if rng.random() < 0.6 else 0 for _ in range(n)]
    need = have[:]
    if n < 50:
        rng.shuffle(need)
    else:
        if kind == "near":
            for i in range(n):
                j = (i + rng.randint(-20, 20)) % n
                move = rng.randint(0, need[i])
                move = min(move, 10**9 - need[j]) if j != i else 0
                need[i] -= move
                need[j] += move
        else:
            rng.shuffle(need)
print(n)
print(*have)
print(*need)
