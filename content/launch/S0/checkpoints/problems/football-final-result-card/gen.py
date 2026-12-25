import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

teams = ['Lions','Hawks','Tigers','Falcons','Rockets','Eagles','Panthers','Warriors','Strikers','Comets']
if len(A) > 1:
    lo = 15 if A[1] == 'top' else 8
    print(rng.choice(teams), rng.choice(teams), rng.randint(lo, 15), rng.randint(lo, 15))
else:
    p, q = rng.sample(teams, 2)
    print(p, q, rng.randint(0, 6), rng.randint(0, 6))
