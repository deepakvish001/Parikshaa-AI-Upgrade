import random
import sys

# Modes (Args: seed mode):
#   overlap: only large packets that must share kinds
#   missing: no packet holds one of the kinds, answer -1
#   dear: only single kinds at prices near 10^6, total about 16 * 10^6
#   ratio: a tempting cheap big packet leaves one very dear kind
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, k, rows = A[1], 16, []
    if mode == "overlap":
        for _ in range(100):
            rows.append((rng.randint(1000, 2000), rng.sample(range(1, k + 1), rng.randint(9, 11))))
    elif mode == "missing":
        gone = rng.randint(1, k)
        rest = [x for x in range(1, k + 1) if x != gone]
        for _ in range(100):
            rows.append((rng.randint(1, 10000), rng.sample(rest, rng.randint(1, 8))))
    elif mode == "dear":
        for i in range(100):
            rows.append((rng.randint(990000, 1000000), [i % k + 1]))
    else:
        kinds = rng.sample(range(1, k + 1), k)
        rows.append((150, kinds[:15]))
        rows.append((1000, kinds[15:]))
        rows.append((400, kinds[:8]))
        rows.append((400, kinds[8:]))
        while len(rows) < 100:
            rows.append((rng.randint(5000, 9000), rng.sample(kinds, rng.randint(1, 4))))
    rng.shuffle(rows)
    print(k, len(rows))
    for price, kinds in rows:
        print(price, len(kinds), *kinds)
    sys.exit()

k, m = A[1], A[2]
print(k, m)
for _ in range(m):
    c = rng.randint(1, max(1, min(k, A[3])))
    kinds = rng.sample(range(1, k + 1), c)
    print(rng.randint(1, A[4]) * c, c, *kinds)
