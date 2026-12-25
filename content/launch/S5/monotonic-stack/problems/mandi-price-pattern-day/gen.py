# Args: seed t total maxv [mode]. Prints t price lists whose lengths add up to total (at most 100000);
# prices in 1..maxv. Modes:
#   random   uniform prices (default): the answer is usually a small day
#   avoid    a list with no settle day at all (built so that, before the highest price, every
#            price is above every price after it, and the same inside each part): the answer is -1
#   late     an "avoid" list with one last price that completes the pattern: the answer is n
#   asc      prices that never fall: -1
#   desc     prices that never rise: -1
#   equal    only 3 different prices: equal prices must not count
#   valley   falling, then rising: -1
#   middle   an "avoid" list completed by one day in the middle, random prices after it: the answer is that
#            day, the first one, not any later settle day
#   drop     price 1, then prices that fall from maxv, then 2: only the last day settles, under an early peak
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
total = min(total, 100000)

sizes = [1] * t
for _ in range(total - t):
    sizes[rng.randrange(t)] += 1


def avoid(n):
    # Distinct values 1..n with no i < j < k, a[i] < a[k] < a[j]. Put the top value at a random
    # place p; the p values before it are the next biggest, the rest are the smallest; repeat inside.
    a = [0] * n
    work = [(0, n, 1)]  # (start, length, smallest value)
    while work:
        s, m, v = work.pop()
        if m == 0:
            continue
        p = rng.randrange(m)
        a[s + p] = v + m - 1
        work.append((s, p, v + (m - 1 - p)))
        work.append((s + p + 1, m - 1 - p, v))
    scale = max(1, maxv // max(1, n))
    return [x * scale for x in a]


def make(n):
    if mode == "avoid":
        return avoid(n)
    if mode == "late":
        if n < 3:
            return avoid(n)
        b = avoid(n - 1)
        # complete a pattern with the last day: take a peak and a lower day before it
        for j in range(1, n - 1):
            lo = min(b[:j])
            if b[j] - lo >= 2:
                return b + [lo + 1]
        return b + [b[-1]]
    if mode == "middle":
        if n < 6:
            return avoid(n)
        b = avoid(n // 2)
        lo = b[0]
        for j in range(1, len(b)):
            if b[j] - lo >= 2:
                return b + [lo + 1] + [rng.randint(1, maxv) for _ in range(n - len(b) - 1)]
            lo = min(lo, b[j])
        return b + [rng.randint(1, maxv) for _ in range(n - len(b))]
    if mode == "drop":
        if n < 3 or maxv < n:
            return avoid(n)
        return [1] + sorted(rng.sample(range(3, maxv + 1), n - 2), reverse=True) + [2]
    if mode == "asc":
        return sorted(rng.randint(1, maxv) for _ in range(n))
    if mode == "desc":
        return sorted((rng.randint(1, maxv) for _ in range(n)), reverse=True)
    if mode == "equal":
        vals = rng.sample(range(1, maxv + 1), min(3, maxv))
        return [rng.choice(vals) for _ in range(n)]
    if mode == "valley":
        h = n // 2
        return sorted((rng.randint(1, maxv) for _ in range(h)), reverse=True) + sorted(rng.randint(1, maxv) for _ in range(n - h))
    return [rng.randint(1, maxv) for _ in range(n)]


lines = [str(t)]
for n in sizes:
    lines.append(str(n))
    lines.append(" ".join(map(str, make(n))))
print("\n".join(lines))
