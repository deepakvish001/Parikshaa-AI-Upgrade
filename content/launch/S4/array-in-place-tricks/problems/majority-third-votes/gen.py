# Args: seed n mode idmax. Prints one test: "n", then the n votes (candidate ids).
# Size note: the stated limits are n <= 10^5 and ids up to 10^9, but 10^5 ids of 10 digits each would be about
# 1.1 MB, over the 900 KB input cap. So the tests with n near 10^5 use ids up to idmax = 999999 (at most
# 6 digits), and the tests with ids near 10^9 (idmax = 1000000000) stop at 7 * 10^4 votes.
# mode (the votes; every mode except late and block is shuffled):
#   two      - 2 ids each get more than n / 3 votes, the rest is noise: the answer has 2 ids
#   one      - 1 id gets more than n / 3 votes (often more than half), the rest is noise
#   justover - 1 id gets exactly n // 3 + 1 votes and another exactly n // 3: only the first counts
#   tie3     - 3 ids get n // 3 votes each, the rest is noise: nobody is over a third
#   noise    - random ids from a pool of about n / 2 ids: nobody is over a third
#   few      - random ids from a pool of 3 or 4 ids: counts close to n / 3
#   distinct - every vote is a different id
#   all      - every vote is for the same id
#   late     - noise first, then the votes of 1 or 2 winners at the end
#   block    - each id's votes come in 1 block: winner A, noise, winner B
#   trap     - X, then B b times, then M, then B: here slot 1 is empty while B sits in slot 2. After that come
#              pairs "B, y" and more B votes, so a pass that checks the empty slot 1 before candidate 2 ends
#              with B in both slots (n >= 5; B is the only winner)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "noise"
idmax = int(args[3]) if len(args) > 3 else 999999
rng = random.Random(seed)


def ids(k):
    return rng.sample(range(1, idmax + 1), k)


def noise(m, avoid, pool=None):
    if m <= 0:
        return []
    size = pool or max(4, n // 2)
    p = [x for x in ids(min(idmax, size + len(avoid))) if x not in avoid][:size]
    out = [rng.choice(p) for _ in range(m)]
    # keep every noise id at or below n / 3 votes
    cnt = {}
    res = []
    for x in out:
        if 3 * (cnt.get(x, 0) + 1) > n:
            x = rng.choice(p)
            if 3 * (cnt.get(x, 0) + 1) > n:
                continue
        cnt[x] = cnt.get(x, 0) + 1
        res.append(x)
    while len(res) < m:
        x = ids(1)[0]
        if x not in avoid and 3 * (cnt.get(x, 0) + 1) <= n:
            cnt[x] = cnt.get(x, 0) + 1
            res.append(x)
    return res


shuffle = True
if mode == "two":
    A, B = ids(2)
    ca = rng.randint(n // 3 + 1, max(n // 3 + 1, n // 2))
    cb = rng.randint(n // 3 + 1, max(n // 3 + 1, n - ca))
    cb = min(cb, n - ca)
    v = [A] * ca + [B] * cb + noise(n - ca - cb, {A, B})
elif mode == "one":
    A = ids(1)[0]
    ca = rng.randint(n // 3 + 1, n)
    v = [A] * ca + noise(n - ca, {A})
elif mode == "justover":
    A, B = ids(2)
    ca, cb = n // 3 + 1, min(n // 3, n - (n // 3 + 1))
    v = [A] * ca + [B] * cb + noise(n - ca - cb, {A, B})
elif mode == "tie3":
    A, B, C = ids(3)
    k = n // 3
    v = [A] * k + [B] * k + [C] * k + noise(n - 3 * k, {A, B, C})
elif mode == "noise":
    v = noise(n, set())
elif mode == "few":
    p = ids(rng.choice([3, 4]))
    v = [rng.choice(p) for _ in range(n)]
elif mode == "distinct":
    v = ids(n)
elif mode == "all":
    v = [ids(1)[0]] * n
elif mode == "late":
    A, B = ids(2)
    ca = n // 3 + 1 + rng.randint(0, max(0, n // 20))
    cb = n // 3 + 1 if rng.random() < 0.5 and ca + n // 3 + 1 <= n else 0
    w = [A] * ca + [B] * cb
    rng.shuffle(w)
    v = noise(n - len(w), {A, B}) + w
    shuffle = False
elif mode == "block":
    A, B = ids(2)
    ca = n // 3 + 1
    cb = n // 3 + 1 if 2 * (n // 3 + 1) <= n else 0
    v = [A] * ca + noise(n - ca - cb, {A, B}) + [B] * cb
    shuffle = False
elif mode == "trap":
    B, X, M = ids(3)
    q = max(0, (n - 5) // 4)
    others = [x for x in ids(q + 3) if x not in (B, X, M)][:q]
    b = q + 2
    rest = []
    for y in others:
        rest += [B, y]
    rest += [B] * (n - 3 - b - len(rest))
    v = [X] + [B] * b + [M] + [B] + rest
    shuffle = False
else:
    raise SystemExit("unknown mode " + mode)

assert len(v) == n
if shuffle:
    rng.shuffle(v)
sys.stdout.write(f"{n}\n" + " ".join(map(str, v)) + "\n")
