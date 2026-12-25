import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
rows = []
for i in range(n - 1):
    left = n - 1 - i
    if kind == "one":
        s, m = 1, n
    elif kind == "tiny":
        s, m = rng.randint(1, 3), rng.randint(1, 4)
    elif kind == "mixed":
        s, m = rng.randint(1, max(1, n // 2)), rng.randint(1, n)
    elif kind == "far":
        s, m = rng.choice([1, 1, rng.randint(2, 4)]), n
    elif kind == "exact":
        s = rng.randint(1, 3)
        m = max(1, left // s - rng.randint(0, 1))
    elif kind == "edge":
        s = rng.choice([1, 79, 80, 81, 82])
        m = rng.randint(1, n)
    elif kind == "justabove":
        s = rng.choice([1, 2, 81, 83, 97])
        s = 1 if i % 40 == 0 else s
        m = n
    elif kind == "small":
        s, m = rng.randint(1, 80), rng.randint(n // 2 + 1, n)
    elif kind == "short":
        s, m = rng.randint(1, 80), rng.randint(1, 6)
    elif kind == "rand":
        s = rng.randint(1, rng.choice([3, 30, 300, n]))
        m = rng.randint(1, rng.choice([3, 30, 300, n]))
    else:
        s, m = 2, n
    rows.append((min(s, 50000), max(1, min(m, 50000))))
print(n)
for row in rows:
    print(*row)
