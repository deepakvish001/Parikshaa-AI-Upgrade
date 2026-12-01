# Args: seed n q mode. Prints one test: n daily amounts, then q targets.
# Modes:
#   random - amounts 0..10^9 (about 1 in 10 is 0); targets near running totals, exact totals,
#            totals + 1, and some past the grand total (NEVER)
#   small  - amounts 0..9, targets 1..total + 2 (the brute checks these)
#   zeros  - most days sell 0, and most targets equal a running total exactly
#            (upper_bound and a binary search that may stop on any equal total go wrong)
#   big    - amounts close to 10^9, so the running total passes 2^31 on day 3 (int overflows)
#   anti   - amounts 0..2 and every target close to the grand total
#            (a scan from day 1 for every target walks almost all n days)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
B = 10**9
TMAX = 10**14
a = []
for _ in range(n):
    if mode == "small":
        a.append(rng.randint(0, 9))
    elif mode == "anti":
        a.append(rng.randint(0, 2))
    elif mode == "zeros":
        a.append(0 if rng.random() < 0.6 else rng.randint(1, B))
    elif mode == "big":
        a.append(rng.randint(B - 1000, B))
    else:
        a.append(0 if rng.random() < 0.1 else rng.randint(1, B))
pre = []
s = 0
for v in a:
    s += v
    pre.append(s)
total = s
qs = []
for _ in range(q):
    r = rng.random()
    if mode == "small":
        x = rng.randint(1, total + 2)
    elif mode == "anti":
        x = rng.randint(max(1, total * 9 // 10), max(1, total))
    elif r < 0.45:
        x = rng.choice(pre)
    elif r < 0.6:
        x = rng.choice(pre) + 1
    elif r < 0.75:
        x = rng.randint(1, max(1, total))
    elif r < 0.85:
        x = rng.choice((1, total, total + 1, TMAX))
    else:
        x = rng.randint(1, TMAX)
    qs.append(min(TMAX, max(1, x)))
lines = [f"{n} {q}", " ".join(map(str, a))]
lines += [str(x) for x in qs]
print("\n".join(lines))
