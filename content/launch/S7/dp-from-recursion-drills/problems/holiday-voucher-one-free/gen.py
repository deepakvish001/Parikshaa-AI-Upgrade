import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   cheapfree: the dearest activity the voucher fits is nearly worthless
#   leftover: joy follows cost, so the voucher changes what should be bought
#   nomoney: only the voucher can be used
#   limit: every cost is at the voucher limit or one above
#   novoucher: the voucher fits nothing
if isinstance(A[1], str):
    mode = A[1]
    n, b, v = 200, 5000, 2500
    rows = [(rng.randint(200, 900), rng.randint(1000, 9000)) for _ in range(n)]
    if mode == "cheapfree":
        rows[rng.randrange(n)] = (v, 1)
        rows[rng.randrange(n)] = (rng.randint(5, 50), 10**6)
    elif mode == "leftover":
        b, v = 1000, 1000
        rows = [(c, c * 10 + rng.randint(0, 9)) for c in (rng.randint(300, 1000) for _ in range(n))]
    elif mode == "nomoney":
        b, v = 0, 5000
        rows = [(rng.randint(1, 5000), rng.randint(1, 10**6)) for _ in range(n)]
    elif mode == "limit":
        rows = [(rng.choice([v, v + 1]), rng.randint(1, 10**6)) for _ in range(n)]
    else:
        b, v = 4999, 1
        rows = [(rng.choice([2, 1000, 1666, 1667]), rng.randint(10**5, 10**6)) for _ in range(n)]
    print(n, b, v)
    for row in rows:
        print(*row)
    sys.exit()

n, b, v, hc, hj = A[1], A[2], A[3], A[4], A[5]
print(n, b, v)
for _ in range(n):
    print(rng.randint(1, hc), rng.randint(1, hj))
