# Args: seed n q lo hi. Prints one test: n, n values in lo..hi, q, then q queries.
# About half of the queries are values from the array (so they are found), the rest are random in lo..hi.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
rng = random.Random(seed)
a = [rng.randint(lo, hi) for _ in range(n)]
qs = []
for _ in range(q):
    if rng.random() < 0.5:
        qs.append(rng.choice(a))
    else:
        qs.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, a)))
print(q)
print(" ".join(map(str, qs)))
