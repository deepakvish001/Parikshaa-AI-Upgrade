# Args: seed t n maxa [mode]. Prints one test file with t lanes.
# n = 0 picks a random n in 1..8 per lane. Heights are in 0..maxa.
# Modes: random (default),
#        bumps (a rising lane with sharp bumps and dips: the best plan raises some slabs and lowers others),
#        falling (heights go down: everything must meet somewhere in the middle),
#        saw (0, maxa, 0, maxa, ...: the cost is huge and passes 2^31 on long lanes),
#        distinct (all heights different: a DP over the heights has n columns),
#        steps (long flat runs at a few heights).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxa = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    if mode == "bumps":
        a, cur = [], rng.randint(0, max(0, maxa // 4))
        for _ in range(n):
            cur = min(maxa, cur + rng.randint(0, max(1, 2 * maxa // max(4, n))))
            r = rng.random()
            if r < 0.15:
                a.append(min(maxa, cur + rng.randint(0, maxa // 3)))
            elif r < 0.3:
                a.append(max(0, cur - rng.randint(0, maxa // 3)))
            else:
                a.append(cur)
    elif mode == "falling":
        a = sorted((rng.randint(0, maxa) for _ in range(n)), reverse=True)
    elif mode == "saw":
        a = [0 if j % 2 else maxa for j in range(n)]
    elif mode == "distinct":
        a = rng.sample(range(0, maxa + 1), n)
    elif mode == "steps":
        levels = [rng.randint(0, maxa) for _ in range(rng.randint(2, 4))]
        a = []
        while len(a) < n:
            a += [rng.choice(levels)] * rng.randint(1, max(1, n // 5))
        a = a[:n]
    else:
        a = [rng.randint(0, maxa) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
