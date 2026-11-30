# Args: seed q mode. Prints one test: q lines "set i p", "cheapest" or "priciest", with
# 1 <= i <= 10^5 and 1 <= p <= 10^6. At least 1 line is a question.
# Modes:
#   random - ids and prices anywhere
#   small  - ids 1..6, prices 1..8, so ties and repeated updates are common (the brute checks these)
#   ties   - many ids but only 4 prices, so the top and the bottom price are shared by many ids
#   churn  - 30 ids whose prices change again and again (a stale old pair is soon wrong)
#   drop   - every price only goes down or up a little, the old cheapest is often replaced
#   big    - ids near 10^5 and prices near 10^6
#   scan   - first half: distinct new ids; second half: questions with a few updates
#            (walking every item per question is slow)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
N, M = 10**5, 10**6
if mode == "small":
    gid, gp = (lambda: rng.randint(1, 6)), (lambda: rng.randint(1, 8))
elif mode == "ties":
    gid, gp = (lambda: rng.randint(1, N)), (lambda: rng.choice((5, 6, 999999, 1000000)))
elif mode == "churn":
    ids = rng.sample(range(1, N + 1), 30)
    gid, gp = (lambda: rng.choice(ids)), (lambda: rng.randint(1, 50))
elif mode == "big":
    gid, gp = (lambda: rng.randint(N - 40, N)), (lambda: rng.randint(M - 40, M))
else:
    gid, gp = (lambda: rng.randint(1, N)), (lambda: rng.randint(1, M))
ops = []
asks = 0
cur = {}
if mode == "scan":
    ids = rng.sample(range(1, N + 1), q // 2)
    for i in ids:
        ops.append(f"set {i} {rng.randint(1, M)}")
    for k in range(q - q // 2):
        if k % 50 == 49:
            ops.append(f"set {rng.choice(ids)} {rng.randint(1, M)}")
        else:
            ops.append(rng.choice(("cheapest", "priciest")))
            asks += 1
else:
    set_share = {"small": 0.55, "churn": 0.6, "drop": 0.6}.get(mode, 0.5)
    seen = []
    for k in range(q):
        if (k < q - 1 or asks > 0) and (k == 0 or rng.random() < set_share):
            if mode == "drop" and seen and rng.random() < 0.8:
                i = rng.choice(seen)
                p = min(M, max(1, cur[i] + rng.randint(-3, 3)))
            else:
                i, p = gid(), gp()
            if i not in cur:
                seen.append(i)
            cur[i] = p
            ops.append(f"set {i} {p}")
        else:
            ops.append(rng.choice(("cheapest", "priciest")))
            asks += 1
print(q)
print("\n".join(ops))
