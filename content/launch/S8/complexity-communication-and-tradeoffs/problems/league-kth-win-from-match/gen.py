import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, mode = A[1], A[2], A[3]
teams = A[4]
print(n, q)
if mode == "absent":
    print(*([2] * n))
    for _ in range(q):
        print(1, rng.randint(1, 9), rng.randint(1, n))
else:
    winner = arr(n, 1, min(teams, n))
    print(*winner)
    for _ in range(q):
        t = rng.choice(winner) if rng.random() < 0.85 else rng.randint(1, n)
        most = max(1, min(n, winner.count(t) + 1)) if n <= 1000 else max(1, n // teams)
        print(t, rng.randint(1, n if rng.random() < 0.5 else max(1, n // 4)), rng.randint(1, most))
