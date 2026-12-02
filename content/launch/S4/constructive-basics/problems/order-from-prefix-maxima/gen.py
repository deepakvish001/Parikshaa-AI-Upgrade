# Args: seed t lo hi mode. Prints one test: t, then for each case a line with n (uniform in lo..hi)
# and a line with the n board readings q[1..n]. The caller keeps t * hi <= 10^5 (the sum of n).
# A valid board is the running maximum of some order of 1..n; it never goes down and has q[i] >= i.
# mode:
#   valid  - the running maximum of a random order (it reaches n early: long flat stretches)
#   slow   - the order starts with n, so the board is n everywhere (the most filling)
#   inc    - the sorted order: q = 1 2 ... n, every place is a jump
#   tight  - a sorted order with random neighbour swaps: q[i] is i or i + 1, so the free tickets
#            are just barely enough
#   badlow - a board that never goes down and ends at n, but has q[i] < i somewhere (-1)
#   baddec - a valid board with 1 reading lowered below the one before it (-1)
#   badend - the board stops at n - 1 (needs n >= 2; -1)
#   mix    - each case picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "valid"
rng = random.Random(seed)


def runmax(p):
    q, best = [], 0
    for v in p:
        best = max(best, v)
        q.append(best)
    return q


def make(n, md):
    if md == "valid":
        p = list(range(1, n + 1))
        rng.shuffle(p)
        return runmax(p)
    if md == "slow":
        return [n] * n
    if md == "inc":
        return list(range(1, n + 1))
    if md == "tight":
        p = list(range(1, n + 1))
        for i in range(0, n - 1):
            if rng.random() < 0.5:
                p[i], p[i + 1] = p[i + 1], p[i]
        return runmax(p)
    if md == "badlow":
        if n < 2:
            return [1]
        i = rng.randint(2, n)            # place i (1-based) gets a reading below i
        v = rng.randint(1, i - 1)
        q = [v] * i
        for j in range(i + 1, n + 1):
            q.append(rng.randint(max(q[-1], min(j, n)), n) if j < n else n)
        if i == n:
            q[-1] = v                    # the last reading itself is too low
        return q
    if md == "baddec":
        if n < 2:
            return [1]
        p = list(range(1, n + 1))
        rng.shuffle(p)
        q = runmax(p)
        cand = [i for i in range(1, n) if q[i - 1] > 1]
        if not cand:
            return [n] * (n - 1) + [n - 1]
        i = rng.choice(cand)
        q[i] = rng.randint(1, q[i - 1] - 1)
        return q
    if md == "badend":
        if n < 2:
            return [1]
        p = list(range(1, n))
        rng.shuffle(p)
        return runmax(p) + [n - 1]
    raise SystemExit("unknown mode " + md)


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    md = rng.choice(["valid", "valid", "tight", "inc", "slow", "badlow", "baddec", "badend"]) if mode == "mix" else mode
    lines.append(str(n))
    lines.append(" ".join(map(str, make(n, md))))
sys.stdout.write("\n".join(lines) + "\n")
