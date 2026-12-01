# Args: seed n vmax [kmode] [values]. Prints one test: n track heights and the limit k.
# kmode:  mid (default: k random in -2*vmax..2*vmax), pos (0..2*vmax), neg (-2*vmax..-1), zero (k = 0),
#         minus1 (k = -1: pairs with a[i] >= a[j]), exact (k = a[i] - a[j] of a random pair, so some
#         differences equal k), top (k = 2 * 10^9 - 1 or a big k that makes a[j] + k pass 2^31),
#         bottom (k = -2 * 10^9: a[j] + k goes below -2^31).
# values: random (in -vmax..vmax, default), few (only a handful of values, many ties), asc (sorted up),
#         desc (sorted down), ends (only -vmax and vmax).
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
kmode = args[3] if len(args) > 3 else "mid"
values = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if values == "few":
    pool = [rng.randint(-vmax, vmax) for _ in range(4)]
    a = [rng.choice(pool) for _ in range(n)]
elif values == "ends":
    a = [rng.choice((-vmax, vmax)) for _ in range(n)]
else:
    a = [rng.randint(-vmax, vmax) for _ in range(n)]
    if values == "asc":
        a.sort()
    elif values == "desc":
        a.sort(reverse=True)

K = 2 * 10**9
if kmode == "pos":
    k = rng.randint(0, 2 * vmax)
elif kmode == "neg":
    k = -rng.randint(1, max(1, 2 * vmax))
elif kmode == "zero":
    k = 0
elif kmode == "minus1":
    k = -1
elif kmode == "exact":
    i, j = rng.randint(0, n - 1), rng.randint(0, n - 1)
    k = a[i] - a[j]
elif kmode == "top":
    k = rng.choice((K - 1, 1500000000, 1999999999, 1200000000))
elif kmode == "bottom":
    k = rng.choice((-K, -1500000000, -1999999999))
else:
    k = rng.randint(-2 * vmax, 2 * vmax)
k = max(-K, min(K, k))
print(n, k)
print(" ".join(map(str, a)))
