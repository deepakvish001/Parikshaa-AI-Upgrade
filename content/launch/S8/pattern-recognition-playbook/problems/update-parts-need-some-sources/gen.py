import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n mode top. Modes: 0 forward links, 1 long chain, 2 and 3 any links, ring (one cycle
# broken at a single part), stuck (one pair waits on each other), free (k = 0 but sources listed),
# fifo (groups of four where the source found first finishes last).

n, mode, top = A[1], A[2], A[3]
if mode in ("ring", "stuck", "free", "fifo"):
    print(n)
    if mode == "ring":
        for i in range(1, n + 1):
            before = i - 1 if i > 1 else n
            print(rng.randint(top // 2 + 1, top), int(i != 1), 1, before)
    elif mode == "stuck":
        for i in range(1, n - 1):
            if i == 1:
                print(rng.randint(1, top), 0, 0)
            else:
                print(rng.randint(1, top), 1, 1, rng.randint(1, i - 1))
        print(1, 1, 1, n)
        print(1, 1, 1, n - 1)
    elif mode == "free":
        for i in range(n):
            src = [s if s <= i else s + 1 for s in rng.sample(range(1, n), 2)]
            print(rng.randint(1, top), 0, 2, *src)
    else:
        label = list(range(1, n + 1))
        rng.shuffle(label)
        rows = [None] * n
        for j in range(0, n - 3, 4):
            a, b, c, x = label[j:j + 4]
            rows[a - 1] = (top - rng.randint(0, 100), 0, 0)
            rows[b - 1] = (rng.randint(1, 100), 0, 0)
            rows[c - 1] = (rng.randint(1, 100), 1, 1, b)
            rows[x - 1] = (rng.randint(1, 100), 1, 2, a, c)
        for row in rows:
            print(*(row or (1, 0, 0)))
    sys.exit()

print(n)
if mode == 1:
    # one long chain written backwards: part i needs part i + 1
    for i in range(1, n + 1):
        if i < n:
            print(rng.randint(top // 2 + 1, top), 1, 1, i + 1)
        else:
            print(rng.randint(top // 2 + 1, top), 0, 0)
else:
    budget = 60000
    for i in range(1, n + 1):
        m = rng.randint(0, min(3, n - 1, budget))
        if mode == 0 and i > 1:
            m = min(m, i - 1)
            src = rng.sample(range(1, i), m)
        elif mode == 0:
            m, src = 0, []
        else:
            src = [s if s < i else s + 1 for s in rng.sample(range(1, n), m)]
        budget -= m
        k = rng.randint(min(1, m), m)
        if mode == 2 and rng.randrange(5) == 0:
            k = 0
        print(rng.randint(1, top), k, m, *src)
