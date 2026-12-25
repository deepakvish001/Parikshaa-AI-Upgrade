import random
import sys

# Args: seed n m k kind. random; chain: 1-2, 2-3, ...; back: the chain from the far end;
# rounds: neighbours merge in rounds; halves: two halves fill, then join at the end;
# repeats: the same few links again and again before new ones.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
print(n, m, k)
if kind == "back":
    for i in range(1, m + 1):
        x = n - 1 - (i - 1) % (n - 1)
        print(x + 1, x)
elif kind == "rounds":
    out, step = [], 1
    while step < n:
        for x in range(1, n - step + 1, 2 * step):
            out.append((x + step - 1, min(n, x + 2 * step - 1)))
        step *= 2
    for i in range(m):
        print(*out[i % len(out)])
elif kind == "halves":
    h = n // 2
    for i in range(m - 1):
        x = i % (h - 1) + 1
        base = 0 if i % 2 == 0 else h
        print(base + x, base + x + 1)
    print(h, n)
elif kind == "repeats":
    out = []
    for i in range(m // 2):
        x = 1 + i % 20
        out.append((x, x + 1) if i % 2 else (x + 1, x))
    at = 21
    while len(out) < m:
        out.append((rng.randint(1, at), at + 1) if at < n else (1, 2))
        at += 1
    for row in out:
        print(*row)
elif kind == "chain":
    for i in range(1, m + 1):
        x = (i - 1) % (n - 1) + 1
        print(x, x + 1)
else:
    for _ in range(m):
        u = rng.randint(1, n)
        v = rng.randint(1, n - 1)
        print(u, v if v < u else v + 1)
