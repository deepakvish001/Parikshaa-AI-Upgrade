import random
import sys

# Args: seed n m wlo whi amax extra    random kinds
#       seed MODE                      aimed shapes:
#   range    one kind of 1 kg sacks, so the answer is exactly hi - lo + 1
#   fixed    lo equals hi for every kind
#   heavy    most minimum orders are already above m, small kinds come after them
#   exactm   the only new weight of each kind lands on m or one past it

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    m = 100000
    if A[1] == "range":
        lo = rng.randint(100, 5000)
        rows = [(1, lo, lo + rng.randint(1000, 60000))]
    elif A[1] == "fixed":
        rows = []
        for _ in range(100):
            a = rng.randint(1, 40)
            rows.append((rng.randint(50, 900), a, a))
    elif A[1] == "heavy":
        rows = [(rng.randint(20000, 100000), a, a + 100) for a in (rng.randint(20, 100000) for _ in range(90))]
        rows += [(rng.randint(2, 500), a, a + rng.randint(0, 6)) for a in (rng.randint(1, 30) for _ in range(10))]
    else:
        k = rng.randint(2, 500)
        rows = [(m // k, k, k), (m // k + 1, k, k), (m, 1, 1), (99999, 1, 2), (rng.randint(30000, 49999), 2, 100000)]
        rng.shuffle(rows)
    print(len(rows), m)
    for row in rows:
        print(*row)
    sys.exit()

n, m, wlo, whi, amax, extra = A[1:7]
print(n, m)
for _ in range(n):
    a = rng.randint(1, amax)
    print(rng.randint(wlo, whi), a, min(100000, a + rng.randint(0, extra)))
