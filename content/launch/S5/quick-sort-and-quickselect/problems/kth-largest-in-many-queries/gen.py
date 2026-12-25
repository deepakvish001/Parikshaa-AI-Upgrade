# Args: seed n q vmax [amode] [qmode]. Prints one test: n daily earnings in 0..vmax and q queries.
# amode: random (default), asc (rising), desc (falling), equal (all the same), few (only 3 values),
#        organ (rising then falling).
# qmode: random (default: any range, any k), full (the whole array, any k), kmin (the whole array,
#        k = its length: the smallest), kmax (the whole array, k = 1: the largest), mix (random
#        ranges, k is 1, the length, the middle or random), short (ranges of 1 to 3 days).
# More qmode: nest (the whole array, then small ranges at and near the ends, k at the edges).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, vmax = map(int, args[:4])
amode = args[4] if len(args) > 4 else "random"
qmode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if amode == "few":
    pool = [rng.randint(0, vmax) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif amode == "equal":
    a = [rng.randint(0, vmax)] * n
else:
    a = [rng.randint(0, vmax) for _ in range(n)]
    if amode == "asc":
        a.sort()
    elif amode == "desc":
        a.sort(reverse=True)
    elif amode == "organ":
        a.sort()
        a = a[0::2] + a[1::2][::-1]

queries = []
for _ in range(q):
    if qmode == "nest":
        # the whole array first, then ranges near its two ends: reordering a in place breaks these
        if not queries:
            l, r = 1, n
        else:
            w = rng.randint(1, max(1, n // 10))
            l = rng.choice((1, n - w + 1, rng.randint(1, n - w + 1)))
            r = l + w - 1
        m = r - l + 1
        queries.append((l, r, rng.choice((1, 2 if m > 1 else 1, m, (m + 1) // 2))))
        continue
    if qmode in ("full", "kmin", "kmax"):
        l, r = 1, n
    elif qmode == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 2))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    m = r - l + 1
    if qmode == "kmin":
        k = m
    elif qmode == "kmax":
        k = 1
    elif qmode == "mix":
        k = rng.choice((1, m, (m + 1) // 2, rng.randint(1, m)))
    else:
        k = rng.randint(1, m)
    queries.append((l, r, k))

print(n, q)
print(" ".join(map(str, a)))
for l, r, k in queries:
    print(l, r, k)
