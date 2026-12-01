# Generator for panel-switch-fewest-presses. stdin: seed n m q smode qmode
# smode (the switches):
#   rand  - each switch flips a uniform random set of the m lights
#   unit  - switch j flips only light j mod m (single lights)
#   dep   - the first half are random, the rest are XORs of 2 or 3 of them (many ways to
#           make the same pattern, so the smallest group matters)
#   few   - each switch flips 1 or 2 lights
#   dupe  - only a few different switches, repeated
#   zero  - random switches, a few of which flip nothing (mask 0)
#   chain - switch j flips lights j and j + 1 (a pattern often needs many switches)
# qmode (the targets):
#   rand  - uniform below 2^m
#   reach - the XOR of a random group of switches (always reachable)
#   mix   - half reach, half rand
#   zero  - about a third are 0, the rest reach
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q, smode, qmode = int(args[0]), int(args[1]), int(args[2]), int(args[3]), args[4], args[5]
rng = random.Random(seed)
M = (1 << m) - 1

if smode == "rand":
    s = [rng.randint(0, M) for _ in range(n)]
elif smode == "unit":
    s = [1 << (j % m) for j in range(n)]
elif smode == "dep":
    h = max(1, n // 2)
    s = [rng.randint(1, M) for _ in range(h)]
    while len(s) < n:
        x = 0
        for j in rng.sample(range(h), min(h, rng.randint(2, 3))):
            x ^= s[j]
        s.append(x)
elif smode == "few":
    s = []
    for _ in range(n):
        x = 1 << rng.randint(0, m - 1)
        if rng.random() < 0.5:
            x |= 1 << rng.randint(0, m - 1)
        s.append(x)
elif smode == "dupe":
    pool = [rng.randint(0, M) for _ in range(rng.randint(1, 3))]
    s = [rng.choice(pool) for _ in range(n)]
elif smode == "zero":
    s = [rng.randint(0, M) if rng.random() < 0.8 else 0 for _ in range(n)]
elif smode == "chain":
    s = [((1 << j) | (1 << (j + 1))) & M if j + 1 < m else 1 << (j % m) for j in range(n)]
else:
    raise SystemExit("unknown smode " + smode)
rng.shuffle(s)


def reach():
    x = 0
    for j in range(n):
        if rng.random() < 0.5:
            x ^= s[j]
    return x


t = []
for k in range(q):
    if qmode == "rand":
        t.append(rng.randint(0, M))
    elif qmode == "reach":
        t.append(reach())
    elif qmode == "mix":
        t.append(reach() if k % 2 == 0 else rng.randint(0, M))
    elif qmode == "zero":
        t.append(0 if rng.random() < 0.34 else reach())
    else:
        raise SystemExit("unknown qmode " + qmode)
lines = [f"{n} {m} {q}", " ".join(map(str, s))] + [str(x) for x in t]
sys.stdout.write("\n".join(lines) + "\n")
