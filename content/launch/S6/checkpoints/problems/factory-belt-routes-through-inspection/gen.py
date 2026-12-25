import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


mode = A[1]
if mode == 0:
    n = rng.randint(2, 9)
    lab = [1] + [x + 1 for x in perm(n - 2)] + [n]
    pairs = set()
    for _ in range(rng.randint(0, 16)):
        i, j = sorted((rng.randint(0, n - 1), rng.randint(0, n - 1)))
        if i < j:
            pairs.add((lab[i], lab[j]))
    pairs = sorted(pairs)
    p = rng.choice([0.2, 0.5])
else:
    n = 33334 if mode == 2 else 30000
    lab = [1] + [x + 1 for x in perm(n - 2)] + [n]
    found = set()
    for i in range(0, n - 3, 3):
        for a, b in ((i, i + 1), (i, i + 2), (i + 1, i + 3), (i + 2, i + 3)):
            found.add((lab[a], lab[b]))
    for i in range((n - 1) // 3 * 3, n - 1):
        found.add((lab[i], lab[i + 1]))
    pairs = sorted(found)
    p = 0.001 if mode == 1 else 0.3
check = "".join("1" if rng.random() < p else "0" for _ in range(n))
print(n, len(pairs))
print(check)
for a, b in pairs:
    print(a, b)
