import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
teams = ["food", "stage", "gate"]
if kind == "one":
    teams = ["food"]
if kind == "many":
    teams = ["t" + "abcdefgh"[a] + "abcdefgh"[b] for a in range(8) for b in range(4)]
names = ["ravi", "meena", "asha", "john"]
print(n, q)
for _ in range(n):
    print(rng.choice(names), rng.choice(teams), 1000 if kind == "max" else 0 if kind == "zero" else rng.randint(0, 1000))
for _ in range(q):
    team = rng.choice(teams)
    if kind == "absent" and rng.random() < 0.6:
        team = "parking"
    extra = 100 if kind == "max" else rng.choice([0, 1, rng.randint(0, 100)])
    print(team, extra)
