import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6
if kind == "small":
    s = rng.randint(1, n)
    m = rng.randint(1, 25)
    bots = [(rng.randint(1, 5), rng.randint(1, 4), rng.randint(0, 6)) for _ in range(n)]
elif kind == "one":
    s = 1
    m = rng.randint(1, 20)
    bots = [(rng.randint(1, 4), rng.randint(1, 3), rng.randint(0, 8)) for _ in range(n)]
elif kind == "trap":
    s = rng.randint(1, 2)
    m = rng.randint(10, 30)
    bots = [(1, 1, rng.randint(5, 9)) if i % 2 == 0 else (rng.randint(2, 4), 5, 0) for i in range(n)]
elif kind == "same":
    s = rng.randint(1, n)
    m = rng.randint(1, 30)
    one = (rng.randint(1, 4), rng.randint(1, 3), rng.randint(0, 4))
    bots = [one] * n
elif kind == "mixed":
    s = rng.randint(1, n)
    m = rng.randint(10**8, 10**9)
    bots = [(rng.randint(1, top), rng.randint(1, 1000), rng.randint(0, top)) for _ in range(n)]
elif kind == "slow":
    s = rng.randint(1, 3)
    m = 10**9
    bots = [(rng.randint(top - 100, top), rng.randint(1, 3), rng.randint(top - 100, top)) for _ in range(n)]
elif kind == "quick":
    s = n
    m = 10**9
    bots = [(rng.randint(1, 3), rng.randint(1, top), rng.randint(0, 5)) for _ in range(n)]
elif kind == "overflow":
    # one very slow robot (it sets the upper bound) and quick ones: uncapped counts add up past 64 bits
    s = n
    m = 10**9
    bots = [(top, 1, top)] + [(1, top, 0)] * (n - 1)
elif kind == "maxtime":
    s = 1
    m = 10**9
    bots = [(top, 1, top) for _ in range(n)]
else:  # half
    s = n // 2
    m = 10**9
    bots = [(1, 1, top) if i % 2 == 0 else (rng.randint(500, 1000), top, 0) for i in range(n)]
print(n, s, m)
for bot in bots:
    print(*bot)
