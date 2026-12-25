# Args: seed t r c broken_percent mode [max_cells]. Prints one test with t halls.
# r = 0 means a random shape with r * c <= max_cells (default 30; c random too when c = 0).
# Each hall gets broken seats with the given chance, then m is chosen by mode:
#   any:  a random m whose answer fits the budget (the answers of one test add up to at most 10^5).
#   peak: the m with the largest answer that still fits the budget.
#   max:  the largest m that can be seated at all (tiny answers: the capacity prune decides).
#   over: one more than the largest m that can be seated (answer 0).
#   tight: m is the sum over the rows of the most students each row holds on its own, and the hall
#         is redrawn until that many can really sit (every row full, the capacity met exactly).
#   gap:  the hall is redrawn until the rows together cannot reach that sum; m is one more than
#         the real maximum (answer 0 although every row on its own has room).
# The generator counts with a row-by-row table only to pick m; the solutions do not see it.
import random
import sys

args = sys.stdin.readline().split()
seed, t, r0, c0, broken = map(int, args[:5])
mode = args[5]
max_cells = int(args[6]) if len(args) > 6 else 30
rng = random.Random(seed)
BUDGET = 10 ** 5


def counts(hall):
    """counts[s] = number of good seatings with s students."""
    r, c = len(hall), len(hall[0])
    table = {(0, 0): 1}
    for i in range(r):
        bad = sum(1 << j for j in range(c) if hall[i][j] == "#")
        rows = [x for x in range(1 << c) if x & (x >> 1) == 0 and x & bad == 0]
        nxt = {}
        for (prev, s), ways in table.items():
            for x in rows:
                if (x << 1) & prev or (x >> 1) & prev:
                    continue
                key = (x, s + bin(x).count("1"))
                nxt[key] = nxt.get(key, 0) + ways
        table = nxt
    out = [0] * (r * c + 2)
    for (_, s), ways in table.items():
        out[s] += ways
    return out


halls = []
left = BUDGET
for q in range(t):
    share = left // (t - q)
    while True:
        c = c0 if c0 else rng.randint(1, min(10, max_cells))
        r = r0 if r0 else rng.randint(1, max_cells // c)
        hall = ["".join("#" if rng.randrange(100) < broken else "." for _ in range(c)) for _ in range(r)]
        cnt = counts(hall)
        top = max(s for s in range(len(cnt)) if cnt[s] > 0)
        cap = 0
        for line in hall:
            bad = sum(1 << j for j in range(c) if line[j] == "#")
            cap += max(bin(x).count("1") for x in range(1 << c) if x & (x >> 1) == 0 and x & bad == 0)
        if (mode == "tight" and top < cap) or (mode == "gap" and top >= cap):
            continue
        if mode == "tight":
            m = cap
        elif mode == "gap":
            m = top + 1
        elif mode == "max":
            m = top
        elif mode == "over":
            m = min(top + 1, r * c)
        else:
            fit = [s for s in range(len(cnt) - 1) if s <= r * c and cnt[s] <= share]
            if mode == "peak":
                m = max(fit, key=lambda s: (cnt[s], s))
            else:
                m = rng.choice(fit)
        if cnt[m] <= share:
            break
    left -= cnt[m]
    halls.append((r, c, m, hall))
print(t)
for r, c, m, hall in halls:
    print(r, c, m)
    print("\n".join(hall))
