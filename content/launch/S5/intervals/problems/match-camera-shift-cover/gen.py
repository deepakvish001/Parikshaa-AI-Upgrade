# Args: seed t n T mode. Prints one test: t cases, each with n shifts and match length T.
# T <= 0 means a random T in 1..10^6 (at least n). Modes:
#   random  shifts anywhere in 0..T + T/10 (often a gap: -1)
#   cover   a chain of about n/2 shifts that covers 0..T, plus shorter shifts inside them
#   touch   like cover, but every handover is exact: a shift starts where the last one ended
#   gap     like cover, then one handover is pulled apart by 1 minute (answer -1)
#   late    like cover, then every shift starts at least 1 minute later (minute 0 is not covered: -1)
#   stairs  shifts that start 1 apart and are long: a learner who takes every shift that reaches further counts too many
#   chain   n short steps that are all needed (answer n: rescanning every shift each round times out)
#   short   an exact chain that stops 1 minute before T (no shift reaches the end: -1)
#   mix     each case picks one of the modes above except short
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, T = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
TOP = 10**6
MODES = ["random", "cover", "touch", "gap", "late", "stairs", "chain"]


def chain(n, T, exact, all_needed=False):
    # m pieces that cover [0, T): piece k is [p[k] - ov, p[k + 1]).
    m = max(1, min(T, n if all_needed else (n // 2 if n > 1 else 1)))
    cuts = sorted(rng.sample(range(1, T), m - 1)) if m > 1 else []
    p = [0] + cuts + [T]
    out = []
    for k in range(m):
        prev = p[k] - p[k - 1] if k > 0 else 1
        ov = 0 if exact or k == 0 else rng.randint(0, max(0, prev - 1) // 2)
        out.append([p[k] - ov, p[k + 1]])
    # shorter shifts inside the chain pieces: they never help
    while len(out) < n:
        a, b = out[rng.randrange(m)]
        l = rng.randint(a, b - 1)
        r = rng.randint(l + 1, b)
        out.append([l, r])
    # the last piece may run past T
    out[m - 1][1] = min(TOP, out[m - 1][1] + rng.randint(0, 3))
    return out


def one(n, T, mode):
    if mode == "random":
        hi = min(TOP - 1, T + T // 10)
        res = []
        for _ in range(n):
            l = rng.randint(0, hi)
            r = min(TOP, l + rng.randint(1, max(1, 3 * T // max(1, n))))
            res.append([l, r])
        return res
    if mode == "cover":
        return chain(n, T, False)
    if mode == "chain":
        return chain(n, T, rng.random() < 0.5, True)
    if mode == "touch":
        return chain(n, T, True)
    if mode == "gap":
        # a cover, then minute c..c+1 is cut out of every shift: a 1-minute gap
        res = chain(n, T, rng.random() < 0.5)
        c = rng.randint(0, T - 1)
        out = []
        for l, r in res:
            if l <= c < r:
                if l < c:
                    out.append([l, c])
                if c + 1 < r:
                    out.append([c + 1, r])
            else:
                out.append([l, r])
        return out[:max(1, n)] if out else [[c + 1, c + 2]]
    if mode == "short":
        res = chain(n, T, True)
        return [[l, min(r, T - 1)] for l, r in res if l < T - 1]
    if mode == "late":
        res = chain(n, T, False)
        sh = rng.randint(1, 3)
        return [[min(l + sh, TOP - 1), min(max(r + sh, l + sh + 1), TOP)] for l, r in res]
    if mode == "stairs":
        step = rng.randint(1, 3)
        ln = max(step + 1, rng.randint(T // 4 + 1, T // 2 + 2))
        res = []
        l = 0
        while len(res) < n and l < T:
            res.append([l, min(TOP, l + ln)])
            l += step
        while len(res) < n:
            a = rng.randint(0, T - 1)
            res.append([a, a + 1])
        return res
    raise SystemExit("unknown mode " + mode)


lines = [str(t)]
for _ in range(t):
    TT = T if T > 0 else rng.randint(max(1, n), TOP)
    md = rng.choice(MODES) if mode == "mix" else mode
    sh = one(n, TT, md)
    rng.shuffle(sh)
    lines.append(f"{len(sh)} {TT}")
    lines.extend(f"{l} {r}" for l, r in sh)
print("\n".join(lines))
