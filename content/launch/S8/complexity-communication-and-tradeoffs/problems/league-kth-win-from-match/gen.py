import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: n q mode teams (after the seed). mode "mixed" random winners among 1..teams,
# "absent" asks about a team that never won, "onlyteam" one team wins everything and
# k is large, "onwin" match l is itself a win of t, "lastwin" k is exactly the last
# win left or one past it.


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, mode = A[1], A[2], A[3]
teams = A[4]
print(n, q)
if mode == "absent":
    print(*([2] * n))
    for _ in range(q):
        print(1, rng.randint(1, 9), rng.randint(1, n))
elif mode == "onlyteam":
    print(*([1] * n))
    for _ in range(q):
        l = rng.randint(1, n // 10)
        print(1, l, rng.randint(n // 2, n - l + 1))
elif mode in ("onwin", "lastwin"):
    winner = arr(n, 1, teams)
    print(*winner)
    total = [0] * (teams + 1)
    left = []  # wins of winner[i] from match i + 1 on
    for t in reversed(winner):
        total[t] += 1
        left.append(total[t])
    left.reverse()
    for _ in range(q):
        i = rng.randrange(n)
        if mode == "onwin":
            k = rng.randint(1, left[i])
        else:
            k = left[i] + rng.randrange(2)
        print(winner[i], i + 1, k)
else:
    winner = arr(n, 1, min(teams, n))
    print(*winner)
    for _ in range(q):
        t = rng.choice(winner) if rng.random() < 0.85 else rng.randint(1, n)
        most = max(1, min(n, winner.count(t) + 1)) if n <= 1000 else max(1, n // teams)
        print(t, rng.randint(1, n if rng.random() < 0.5 else max(1, n // 4)), rng.randint(1, most))
