import random
import sys

# Args: seed n q cmax xmax [mode]
#   (none)  random bundles and requests
#   exact   requests that end exactly on the last copy of a bundle, or one past it
#   refuse  small requests, one that is too big, then small ones again
#   wide    requests and running totals far beyond 32 bits

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, cmax, xmax = A[1], A[2], A[3], A[4]
print(n, q)
mode = A[5] if len(A) > 5 else ""
if mode in ("exact", "refuse"):
    counts = [rng.randint(1, cmax) for _ in range(n)]
    for c in counts:
        print(c, rng.randint(1, 10**6))
    asks = []
    if mode == "exact":
        at, left = 0, counts[0]
        while at < n and len(asks) < q - 2:
            r = rng.random()
            if r < 0.15 and left > 1:
                x = rng.randint(1, left - 1)
            elif r < 0.3 and at + 1 < n:
                x = left + 1
            else:
                x = left
            asks.append(x)
            while at < n and x >= left:
                x -= left
                at += 1
                left = counts[at] if at < n else 0
            left -= x
        rest = left + sum(counts[at + 1:])
        if rest:
            asks.append(rest)
    else:
        asks = [rng.randint(1, xmax) for _ in range(q // 2)]
        asks.append(10**12)
    asks += [1] * (q - len(asks))
    print(*asks[:q])
    sys.exit()
if mode == "wide":
    for _ in range(n):
        print(rng.randint(cmax // 2, cmax), rng.randint(1, 10**6))
    print(*[rng.randint(xmax // 2, xmax) for _ in range(q)])
    sys.exit()
for _ in range(n):
    print(rng.randint(max(1, cmax // 2) if n > 1000 else 1, cmax), rng.randint(1, 10**6 if n > 100 else 9))
print(*[rng.randint(max(1, xmax // 2) if n > 1000 else 1, xmax) for _ in range(q)])
