import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

budget, kind = A[1], A[2]
if kind == "small":
    p = [rng.randint(1, 9) for _ in range(9)]
elif kind == "mid":
    p = [rng.randint(2, max(3, budget)) for _ in range(9)]
elif kind == "coprime":
    p = [rng.choice([4, 5, 6, 7, 9, 11]) for _ in range(9)]
elif kind == "even":
    p = [2 * rng.randint(1, 5) for _ in range(9)]
elif kind == "equal":
    p = [rng.randint(1, 4)] * 9
elif kind == "ones":
    p = [1] * 9
elif kind == "slow":
    p = [rng.randint(1, 3) for _ in range(9)]
elif kind == "cheapbad":
    p = [rng.randint(40, 90) for _ in range(9)]
    p[0] = 7
    p[1] = 11
elif kind == "big":
    p = [rng.randint(4000, 5000) for _ in range(9)]
elif kind == "none":
    p = [5000] * 9
    budget = 4999
else:
    p = [rng.randint(100, 900) for _ in range(9)]
print(budget)
print(*p)
