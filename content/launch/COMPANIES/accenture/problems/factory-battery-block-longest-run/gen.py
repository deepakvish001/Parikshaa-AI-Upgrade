import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "flat", "tight", "loose"):
    n = rng.randint(1, A[2])
    k = rng.randint(1, max(1, min(n, rng.choice([1, 2, 3, n]))))
    use = [rng.randint(1, 9) for _ in range(n)]
    if kind == "flat":
        use = [rng.randint(1, 2)] * n
    budget = 0 if kind == "tight" else rng.randint(0, sum(use) if kind == "loose" else max(1, sum(use) // 2))
else:
    n = 10**5
    k = A[2]
    use = [rng.randint(1, 10**6) for _ in range(n)]
    if kind == "half":
        budget = sum(use) // 2
    elif kind == "whole":
        use = [10**6] * n
        budget = 10**11
    elif kind == "falling":
        use = [10**6 - 7 * i for i in range(n)]
        budget = sum(use) // 3
    elif kind == "slide":
        # block sums only fall, and the run is about half the plan: every move of the left end loses the best block
        use = [10**6 - i for i in range(n)]
        budget = sum(use[n // 2:])
    elif kind == "spikes":
        use = [10**6 if i < n // 10 else rng.randint(1, 10) for i in range(n)]
        budget = 3 * n
    elif kind == "equal":
        use = [5] * n
        budget = 100000
    else:
        budget = rng.randint(0, 10**9)
print(n, k, budget)
print(*use)
