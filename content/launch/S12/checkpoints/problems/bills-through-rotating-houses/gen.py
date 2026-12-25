import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, mode = A[1], A[2], A[3]
label = perm(n)
pairs = []
house = arr(n, 1, k)
if mode == "dag":
    for _ in range(rng.randint(0, 2 * n)):
        a, b = sorted([rng.randrange(n), rng.randrange(n)])
        if a != b:
            pairs.append((a, b))
elif mode == "sparse":
    for _ in range(rng.randint(0, max(1, n // 3))):
        a, b = sorted([rng.randrange(n), rng.randrange(n)])
        if a != b:
            pairs.append((a, b))
elif mode == "none":
    pairs = []
elif mode in ("chain", "back", "loop"):
    pairs = [(i, i + 1) for i in range(n - 1)]
    if mode == "back":
        house = [(n - 1 - i) % k + 1 for i in range(n)]
    if mode == "loop":
        pairs.append((n - 1, rng.randrange(n)))
elif mode == "cycle":
    for _ in range(n + rng.randint(0, n)):
        pairs.append((rng.randrange(n), rng.randrange(n)))
elif mode == "layers":
    width = max(1, n // 20) if n > 100 else 3
    for b in range(width, n):
        for _ in range(2):
            pairs.append((b - rng.randint(1, width), b))
elif mode == "one":
    house = [rng.randint(1, k)] * n
    pairs = [(i, i + 1) for i in range(n - 1)]
pairs = pairs[:60000]
rng.shuffle(pairs)
final = [0] * n
for i in range(n):
    final[label[i] - 1] = house[i]
print(n, len(pairs), k)
print(*final)
for a, b in pairs:
    print(label[a], label[b])
