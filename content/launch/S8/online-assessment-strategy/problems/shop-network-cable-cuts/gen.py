import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m q shape. shape: any, tree, star, chain (one long line, cut from the far end),
# chainback (the same line, cut from the head office end), double (every cable laid twice, one copy cut),
# islands (most machines never had a path to the head office).
if A[4] in ("chain", "chainback", "double", "islands"):
    n, m, q, shape = A[1], A[2], A[3], A[4]
    if shape in ("chain", "chainback"):
        assert m == n - 1 and q == m
        pairs = [(i, i + 1) for i in range(1, n)]
        cuts = list(range(m, 0, -1)) if shape == "chain" else list(range(1, m + 1))
    elif shape == "double":
        half = [(rng.randint(1, i - 1), i) for i in range(2, m // 2 + 2)]
        assert len(half) == m // 2 and m // 2 + 1 <= n and q <= len(half)
        pairs = half + [(b, a) for a, b in half]
        pairs += [(1, 2)] * (m - len(pairs))
        cuts = [i + 1 + len(half) * rng.randint(0, 1) for i in rng.sample(range(len(half)), q)]
    else:
        k = max(2, n // 10)
        pairs = [(rng.randint(1, i - 1), i) for i in range(2, k + 1)]
        while len(pairs) < m:
            pairs.append(tuple(rng.sample(range(k + 1, n + 1), 2)))
        rng.shuffle(pairs)
        cuts = rng.sample(range(1, m + 1), q)
    print(n, m, q)
    for a, b in pairs:
        print(a, b)
    print(*cuts)
    sys.exit()
n, m, q, shape = A[1], A[2], A[3], A[4]
print(n, m, q)
pairs = []
if shape == "star":
    pairs = [(1, i) for i in range(2, n + 1)]
elif shape == "tree":
    pairs = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
while len(pairs) < m:
    a, b = rng.sample(range(1, n + 1), 2)
    pairs.append((a, b))
pairs = pairs[:m]
rng.shuffle(pairs)
for a, b in pairs:
    print(a, b)
print(*rng.sample(range(1, m + 1), q))
