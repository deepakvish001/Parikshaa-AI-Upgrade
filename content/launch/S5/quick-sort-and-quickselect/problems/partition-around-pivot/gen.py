# Args: seed n lo hi [mode]. Prints one test: n cards with values in lo..hi and the called number x.
# Modes: random (x anywhere in lo..hi), pick (x is one of the cards), absent (x is not a card),
#        few (cards from a pool of 4 values, x is one of them: big groups, many x cards),
#        mixed (many x cards placed between bigger cards: the order of the right part matters),
#        sorted, reversed (x is a card from the middle), below (x smaller than every card),
#        above (x bigger than every card), allx (every card is x).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

a = [rng.randint(lo, hi) for _ in range(n)]
x = rng.randint(lo, hi)
if mode == "pick":
    x = rng.choice(a)
elif mode == "absent":
    present = set(a)
    if len(present) == hi - lo + 1:
        a = [v for v in a if v != a[0]] or [lo]
        n = len(a)
    x = rng.randint(lo, hi)
    while x in set(a):
        x = rng.randint(lo, hi)
elif mode == "few":
    pool = rng.sample(range(lo, hi + 1), 4)
    a = [rng.choice(pool) for _ in range(n)]
    x = rng.choice(pool)
elif mode == "mixed":
    x = (lo + hi) // 2
    a = []
    for _ in range(n):
        r = rng.random()
        if r < 0.35:
            a.append(x)
        elif r < 0.7:
            a.append(rng.randint(x + 1, hi))
        else:
            a.append(rng.randint(lo, x - 1))
elif mode == "sorted":
    a.sort()
    x = a[n // 2]
elif mode == "reversed":
    a.sort(reverse=True)
    x = a[n // 2]
elif mode == "below":
    a = [rng.randint(lo + 1, hi) for _ in range(n)]
    x = rng.randint(lo, min(a) - 1)
elif mode == "above":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    x = rng.randint(max(a) + 1, hi)
elif mode == "allx":
    a = [x] * n
print(n, x)
print(" ".join(map(str, a)))
