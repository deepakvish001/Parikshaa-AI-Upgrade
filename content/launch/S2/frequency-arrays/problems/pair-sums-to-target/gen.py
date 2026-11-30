# Args: seed n T lo hi [mode]. Prints one test.
# Modes: random (default), same (every card equal), pool (cards from a few values v and their partners T - v),
#        two (half the cards show v and half show T - v, a huge number of pairs),
#        mid (many cards show T / 2, so a card must not pair with itself), none (no two cards add up to T).
import random
import sys

args = sys.stdin.readline().split()
seed, n, t, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def partner_ok(v):
    return lo <= t - v <= hi


if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "pool":
    pool = []
    while len(pool) < max(2, min(n // 10, 30)):
        v = rng.randint(lo, hi)
        pool.append(v)
        if partner_ok(v):
            pool.append(t - v)
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "two":
    v = rng.randint(max(lo, t - hi), min(hi, t) // 2 - 1)
    a = [v] * (n // 2) + [t - v] * (n - n // 2)
    rng.shuffle(a)
elif mode == "mid":
    half = t // 2
    a = []
    for _ in range(n):
        r = rng.random()
        if r < 0.5 and t % 2 == 0:
            a.append(half)
        else:
            a.append(rng.randint(lo, hi))
elif mode == "none":
    # every card is even and T is odd, or every card is bigger than T
    if t % 2 == 1:
        a = [2 * rng.randint((lo + 1) // 2, hi // 2) for _ in range(n)]
    else:
        a = [rng.randint(max(lo, t + 1), hi) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n, t)
print(" ".join(map(str, a)))
