# Args: seed t total maxid mode. Prints one test: t cases whose vote counts add up to `total`.
# Modes:
#   random - case sizes split at random, ids 1..maxid, a few ids get most votes
#   ties   - in most cases 2 or more ids share the top count (the smallest id must win)
#   repeat - every case uses the same small pool of ids, and early cases have the biggest
#            top counts (a count or a best value carried over from the last case shows)
#   grow   - case 1 uses only ids 1..10, later cases use ids up to maxid
#            (an array sized by the first case is far too small)
#   even   - every case has the same size (total // t, the rest goes to the last case)
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, maxid = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert t <= total

if mode == "even":
    sizes = [total // t] * t
    sizes[-1] += total - sum(sizes)
else:
    cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [total])]
if mode == "repeat":
    sizes.sort(reverse=True)

shared = sorted(rng.sample(range(1, maxid + 1), min(maxid, 6)))
cases = []
for ci, n in enumerate(sizes):
    lo, hi = 1, maxid
    if mode == "grow":
        if ci == 0:
            hi = min(10, maxid)
        else:
            lo = max(1, maxid // 2)
    if mode == "repeat":
        pool = shared
    else:
        pool = [rng.randint(lo, hi) for _ in range(rng.randint(1, max(1, min(n, 8))))]
    if mode == "ties" and n >= 2:
        k = rng.randint(2, min(4, n))
        cand = sorted(set(rng.randint(lo, hi) for _ in range(k)))
        per = n // len(cand)
        votes = [c for c in cand for _ in range(per)]
        extra = [x for x in range(lo, hi + 1) if x not in cand][: n - len(votes)] if hi - lo < 50 else []
        while len(votes) < n:
            x = extra.pop() if extra else rng.randint(lo, hi)
            if x in cand:
                continue
            votes.append(x)
        rng.shuffle(votes)
    else:
        weights = [rng.randint(1, 10) for _ in pool]
        votes = rng.choices(pool, weights=weights, k=n)
        noise = n // 5
        for _ in range(noise):
            votes[rng.randrange(n)] = rng.randint(lo, hi)
    cases.append(votes)

lines = [str(t)]
for votes in cases:
    lines.append(str(len(votes)))
    lines.append(" ".join(map(str, votes)))
print("\n".join(lines))
