# Args: seed n mode [d]. Prints one test: n heights in 1..200 and the limit d.
# Modes:
#   random  heights in 140..180, d from the argument (or random)
#   chain   heights spaced by a step close to d, so most friends can only sit next to
#           their two nearest: few friendly rows, but a long search for check-at-end
#   equal   many equal heights (friends are still different people)
#   exact   heights differ by exactly d in many pairs (aimed at "< d" instead of "<= d")
#   apart   two far-apart groups: no friendly row at all, the answer is 0
#   twins   four heights d apart, each shared by several friends: many friendly rows between
#           equal heights (aimed at treating equal heights as one friend)
#   bridge  two groups of heights and one friend in between who is the only link (aimed at
#           forgetting who is seated, and at greedy chains)
#   spur    a clique of close heights plus friends who can reach only one of them
# Every test is checked to have at most 300000 friendly partial rows (the calls of the
# search that checks at placement time).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
dset = int(args[3]) if len(args) > 3 else None
rng = random.Random(seed)
LIMIT = 300000


def starts(h, d):
    cnt = 0
    used = [False] * len(h)

    def go(last, placed):
        nonlocal cnt
        cnt += 1
        if cnt > LIMIT or placed == len(h):
            return
        for i in range(len(h)):
            if not used[i] and (last == -1 or abs(h[i] - h[last]) <= d):
                used[i] = True
                go(i, placed + 1)
                used[i] = False

    go(-1, 0)
    return cnt


while True:
    d = dset if dset is not None else rng.randint(0, 12)
    if mode == "chain":
        step = max(1, d) if rng.random() < 0.6 else max(1, d - 1)
        base = rng.randint(100, 200 - step * (n - 1)) if step * (n - 1) < 100 else 1
        h = [min(200, base + step * j + rng.choice([0, 0, 1])) for j in range(n)]
    elif mode == "equal":
        vals = rng.sample(range(140, 181), rng.randint(1, 3))
        h = [rng.choice(vals) for _ in range(n)]
    elif mode == "exact":
        base = rng.randint(120, 160)
        h = [base + d * rng.randint(0, 3) for _ in range(n)]
    elif mode == "apart":
        h = [rng.randint(100, 120) if j % 2 else rng.randint(170, 200) for j in range(n)]
        d = min(d, 40)
    elif mode == "twins":
        base = rng.randint(120, 160)
        h = [base + d * (j % 4) for j in range(n)]
    elif mode == "bridge":
        base = rng.randint(120, 150)
        h = [base + rng.randint(0, max(0, d // 3)) for _ in range(n // 2)]
        h += [base + 2 * d + rng.randint(0, max(0, d // 3)) for _ in range(n - 1 - n // 2)]
        h.append(base + d + rng.randint(0, max(0, d // 3)))
    elif mode == "spur":
        base = rng.randint(130, 150)
        h = [base] * (n - 4) + [base + d, base + d, base + 2 * d, base - d]
    else:
        h = [rng.randint(140, 180) for _ in range(n)]
    h = [max(1, min(200, x)) for x in h]
    rng.shuffle(h)
    if starts(h, d) <= LIMIT:
        break
    dset = None if dset is None else max(0, dset - 1)
print(n, d)
print(" ".join(map(str, h)))
