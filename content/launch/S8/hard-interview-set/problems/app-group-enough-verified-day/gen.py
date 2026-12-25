import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n m q share [mode]. share = percent verified. mode: star, chain (one long
# chain that hurts linking without size), repeat (same pairs again and again), layers
# (equal halves merge, questions sit on circle sizes).
def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, share = A[1], A[2], A[3], A[4]
print(n, m, q)
v = [1 if rng.randrange(100) < share else 0 for _ in range(n)]
print(*v)
order = perm(n)
mode = A[5] if len(A) > 5 else ""
pairs, asks = [], []
if mode == "chain":
    pairs = [(order[i], order[i + 1]) for i in range(min(m, n - 1))]
elif mode == "repeat":
    groups = [order[i:i + 8] for i in range(0, n - 7, 8)]
    while len(pairs) < m:
        g = rng.choice(groups[:400])
        a, b = rng.sample(g[:2 + len(pairs) * 7 // m], 2)
        pairs += [(a, b)] * min(rng.randint(2, 5), m - len(pairs))
    asks = [(rng.choice(rng.choice(groups[:400])), rng.randint(2, 9)) for _ in range(q)]
elif mode == "layers":
    step = 1
    while step < n:
        level = [(order[i + rng.randrange(step)], order[i + step]) for i in range(0, n - step, 2 * step)]
        rng.shuffle(level)
        pairs += level
        step *= 2
    asks = [(rng.randint(1, n), min(n, (1 << rng.randint(0, 14)) + rng.randint(0, 1))) for _ in range(q)]
for i in range(len(pairs), m):
    if mode == "star" and i < n - 1:
        pairs.append((order[0], order[i + 1]))
    else:
        pairs.append((rng.randint(1, n), rng.randint(1, n)))
for t in pairs:
    print(*t)
have = sum(v)
if not asks:
    asks = [(rng.randint(1, n), rng.randint(1, max(1, min(n, have + 1)))) for _ in range(q)]
for t in asks:
    print(*t)
