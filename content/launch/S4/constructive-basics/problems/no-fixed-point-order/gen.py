# Args: seed t maxn mode. Prints one test file: t, then t lines with 1 class size n each.
# The total of all n is kept at most 10^5 (the statement's limit): when the random sizes would
# pass it, the last sizes are cut down. With n up to 10^5 the output is about 590 KB.
# Modes:
#   random - every n uniform in 1..maxn
#   odd    - every n odd, from 1..maxn (catches the reverse and the neighbour swap)
#   even   - every n even, from 2..maxn
#   mix    - the sizes 1, 2 and 3 first, then random sizes in 1..maxn, shuffled
#   single - 1 test with n = maxn (t is ignored)
#   ones   - t tests with n = 1
import random
import sys

LIMIT = 100000
args = sys.stdin.readline().split()
seed, t, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "single":
    ns = [maxn]
elif mode == "ones":
    ns = [1] * t
else:
    ns = []
    if mode == "mix":
        ns = [1, 2, 3]
    while len(ns) < t:
        if mode == "odd":
            n = rng.randrange(1, maxn + 1, 2)
        elif mode == "even":
            n = rng.randrange(2, maxn + 1, 2)
        else:
            n = rng.randint(1, maxn)
        ns.append(n)
    rng.shuffle(ns)
    total = 0
    for i in range(len(ns)):
        room = LIMIT - total - (len(ns) - i - 1)
        if ns[i] > room:
            ns[i] = max(1, room)
        total += ns[i]
print(len(ns))
print("\n".join(map(str, ns)))
