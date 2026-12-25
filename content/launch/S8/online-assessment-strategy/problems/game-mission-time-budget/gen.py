import random
import sys

# Args: seed n T longest top    random missions
#       seed MODE               aimed shapes:
#   upgrade   the full clear costs one minute more and is worth far more
#   all       there is time for every full clear, and the total passes 32 bits
#   spare     every time is even and T is odd, so one minute is never used
#   toolong   every full clear is longer than T

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    rows = []
    if A[1] == "upgrade":
        n, T = 200, rng.randint(4000, 6000)
        for _ in range(n):
            a = rng.randint(20, 60)
            p = rng.randint(1000, 2000)
            rows.append((a, p, a + 1, p + rng.randint(1000, 90000000)))
    elif A[1] == "all":
        n = rng.randint(100, 200)
        for _ in range(n):
            a, b = sorted(rng.sample(range(1, 51), 2))
            q = rng.randint(90000000, 100000000)
            rows.append((a, q - rng.randint(1, 1000), b, q))
        T = 10000
    elif A[1] == "spare":
        n, T = 200, 2 * rng.randint(500, 900) + 1
        for _ in range(n):
            a = 2 * rng.randint(2, 30)
            p = rng.randint(10, 1000)
            rows.append((a, p, a + 2 * rng.randint(1, 20), p + rng.randint(1, 500)))
    else:
        n, T = 200, rng.randint(100, 900)
        for _ in range(n):
            p = rng.randint(1, 1000)
            rows.append((rng.randint(2, 40), p, rng.randint(T + 1, 10000), p + rng.randint(1, 100000)))
    print(len(rows), T)
    for row in rows:
        print(*row)
    sys.exit()

n, T, longest, top = A[1], A[2], A[3], A[4]
print(n, T)
for _ in range(n):
    a, b = sorted(rng.sample(range(1, longest + 1), 2))
    p, q = sorted(rng.sample(range(max(1, top // 3), top + 1), 2))
    print(a, p, b, q)
