# Args: seed n k mode [width]. Prints one test: n skills, k, and the window [L, R].
# Modes:
#   random  skills in 1..10^6, the window is centred on the total of a random team,
#           with half-width `width` (default: random)
#   tight   like random with L = R: teams with an exact total
#   small   skills in 1..20 with many repeats: equal totals everywhere
#   edge    the window touches the smallest or the largest possible total
#   none    the window lies outside every team total: the answer is 0
#   top     L is the total of a strong team, R is the largest: the window sits high (aimed at
#           a search that only prunes totals that are too high)
#   atl     L is exactly the strongest team's total (aimed at cutting with <= L)
#   atr     R is exactly the weakest team's total (aimed at cutting with >= R)
#   twins   only two skill values: many different teams with equal skills
# For tight, small and every n > 25, the centre team is usually the k - 1 weakest players
# plus one random player, so the window sits low and the search stays small.
# Every test is checked: the pruned search (the cheapest players left must keep the
# total at most R) makes at most 300000 calls.
import random
import sys

sys.setrecursionlimit(10000)
args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
width = int(args[4]) if len(args) > 4 else None
rng = random.Random(seed)
LIMIT = 300000


def calls(a, L, R):
    a = sorted(a)
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    cnt = 0

    class Over(Exception):
        pass

    def go(start, need, total):
        nonlocal cnt
        cnt += 1
        if cnt > LIMIT:
            raise Over
        if need == 0 or len(a) - start < need:
            return
        if total + pre[len(a)] - pre[len(a) - need] < L:
            return
        for i in range(start, len(a) - need + 1):
            if total + pre[i + need] - pre[i] > R:
                break
            go(i + 1, need - 1, total + a[i])

    try:
        go(0, k, 0)
    except Over:
        pass
    return cnt


w = width
while True:
    if mode == "small":
        a = [rng.randint(1, 20) for _ in range(n)]
    elif mode == "twins":
        v = rng.sample(range(1, 1000), 2)
        a = [rng.choice(v) for _ in range(n)]
    else:
        a = [rng.randint(1, 10 ** 6) for _ in range(n)]
    s = sorted(a)
    lo_all, hi_all = sum(s[:k]), sum(s[-k:])
    team = rng.sample(a, k)
    if (mode in ("tight", "small") or n > 25) and rng.random() < 0.7:
        team = sorted(a)[: k - 1] + [rng.choice(a)]
    mid = sum(team)
    ww = w if w is not None else rng.choice([0, 10, 1000, 30000, 300000])
    if mode == "tight":
        L = R = mid
    elif mode == "top":
        L, R = sum(s[-k - 3:-3]), 8 * 10 ** 6
    elif mode == "atl":
        L, R = hi_all, hi_all + ww
    elif mode == "atr":
        L, R = 1, lo_all
    elif mode == "edge":
        if rng.random() < 0.5:
            L, R = 1, lo_all + ww
        else:
            L, R = hi_all - ww, 8 * 10 ** 6
    elif mode == "none":
        if rng.random() < 0.5 and lo_all > 1:
            L, R = max(1, lo_all - 1 - ww), lo_all - 1
        else:
            L, R = hi_all + 1, min(8 * 10 ** 6, hi_all + 1 + ww)
    else:
        L, R = mid - ww, mid + ww
    L = max(1, min(L, 8 * 10 ** 6))
    R = max(L, min(R, 8 * 10 ** 6))
    if calls(a, L, R) <= LIMIT:
        break
    w = (ww // 10) if ww > 0 else 0
print(n, k, L, R)
print(" ".join(map(str, a)))
