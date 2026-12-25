import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]




def fill(hours, H, greedy):
    # shifts without clashes: the true answer, or the almost-right "fullest shift first"
    n = len(hours)
    total = [0] * (1 << n)
    for mask in range(1, 1 << n):
        total[mask] = total[mask & (mask - 1)] + hours[(mask & -mask).bit_length() - 1]
    if greedy:
        left, used = (1 << n) - 1, 0
        while left:
            left &= ~max((s for s in range(1, 1 << n) if s & left == s and total[s] <= H),
                         key=total.__getitem__)
            used += 1
        return used
    best = [0] * (1 << n)
    for mask in range(1, 1 << n):
        low = mask & -mask
        sub, least = mask, n
        while sub:
            if sub & low and total[sub] <= H:
                least = min(least, best[mask ^ sub])
            sub = (sub - 1) & mask
        best[mask] = least + 1
    return best[-1]


# Args: seed n H kind. kind 0: random; 1: all one-hour jobs, no clashes; 2: every pair
# clashes; 3: the jobs fill four shifts exactly; 4: odd and even jobs clash except with
# their partner, so two shifts are enough but first-fit opens many; 5: clashes in one ring;
# 6: taking the fullest shift first is not best.
n, H, kind = A[1], A[2], A[3]
pairs = [(x, y) for x in range(1, n + 1) for y in range(x + 1, n + 1)]
if kind == 1:
    hours, chosen = [1] * n, []
elif kind == 2:
    hours, chosen = arr(n, 1, H // n), pairs
elif kind == 3:
    hours = []
    for i in range(4):
        parts = n // 4 + (1 if i < n % 4 else 0)
        cuts = [0] + sorted(rng.sample(range(1, H), parts - 1)) + [H]
        hours += [b - a for a, b in zip(cuts, cuts[1:])]
    rng.shuffle(hours)
    chosen = []
elif kind == 4:
    hours = [1] * n
    chosen = [(x, y) for x, y in pairs if x % 2 != y % 2 and (x - 1) // 2 != (y - 1) // 2]
elif kind == 5:
    hours = [1] * n
    ring = list(range(1, n + 1))
    rng.shuffle(ring)
    chosen = [tuple(sorted((ring[i - 1], ring[i]))) for i in range(n)]
elif kind == 6:
    while True:
        hours, chosen = arr(n, H // 8, H // 2), []
        if fill(hours, H, True) > fill(hours, H, False):
            break
else:
    hours = arr(n, 1, H)
    chosen = rng.sample(pairs, rng.randint(0, len(pairs) // 3))
print(n, H, len(chosen))
print(*hours)
for x, y in chosen:
    print(x, y)
