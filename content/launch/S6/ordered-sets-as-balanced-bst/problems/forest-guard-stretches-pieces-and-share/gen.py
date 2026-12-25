import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n q style guards, or: seed mode (chain|wipe|nested|again|ends)
if isinstance(A[1], str):
    mode, n, rows = A[1], 10**9, []
    if mode == "chain":  # touching stretches of one guard, painted side by side
        order = list(range(20000))
        rng.shuffle(order)
        rows = [(1 + i * 50000, (i + 1) * 50000, 1 + (i % 97 == 0)) for i in order]
    elif mode == "wipe":  # many small pieces, then one order over almost all
        while len(rows) < 30000:
            for _ in range(300):
                l = rng.randint(1, n - 1000)
                rows.append((l, l + rng.randrange(1000), rng.randint(1, 100000)))
            rows.append((rng.randint(1, 100), n - rng.randrange(100), rng.randint(1, 100000)))
    elif mode == "nested":  # each stretch lies inside the one before
        rows = [(1 + i * 100, n - i * 100, 1 + i % 3) for i in range(20000)]
    elif mode == "again":  # the same guard orders land it already holds
        n = 1000
        for _ in range(30000):
            l = rng.randint(1, n)
            rows.append((l, min(n, l + rng.randrange(200)), rng.randint(1, 2)))
    else:  # ends: stretches from kilometre 1 or up to kilometre n
        for i in range(30000):
            x = rng.randint(1, n)
            rows.append((1, x, rng.randint(1, 4)) if i % 2 else (x, n, rng.randint(1, 4)))
    print(n, len(rows))
    for row in rows:
        print(*row)
    sys.exit()

n, q, style = A[1], A[2], A[3]
who = A[4]
if style == 1:
    q = min(q, n // 2)
print(n, q)
for k in range(q):
    if style == 1:
        l = r = 2 * k + 1
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        if style == 2:
            r = min(n, l + rng.randrange(20))
        l, r = min(l, r), max(l, r)
    print(l, r, rng.randint(1, who))
