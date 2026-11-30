# Args: seed n q maxv [mode]. Prints one test: n coupons with numbers 1..maxv, then q queries.
# Modes: random (default: about half the queries are on the board), repeat (numbers repeat a lot,
#        every query is on the board), missing (no query is on the board),
#        lastonly (queries take numbers from the last tenth of the board).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = [rng.randint(1, maxv) for _ in range(n)]
if mode == "missing":
    present = set(a)
    queries = []
    while len(queries) < q:
        x = rng.randint(1, 10**9)
        if x not in present:
            queries.append(x)
elif mode == "repeat":
    queries = [rng.choice(a) for _ in range(q)]
elif mode == "lastonly":
    start = max(0, n - max(1, n // 10))
    queries = [a[rng.randrange(start, n)] for _ in range(q)]
else:
    queries = [rng.choice(a) if rng.random() < 0.5 else rng.randint(1, maxv) for _ in range(q)]
print(n)
print(" ".join(map(str, a)))
print(q)
print("\n".join(map(str, queries)))
