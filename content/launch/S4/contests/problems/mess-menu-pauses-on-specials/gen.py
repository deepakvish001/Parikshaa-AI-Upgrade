import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
T = 10**18
if kind == "small":
    m, s, top = rng.randint(1, 6), rng.randint(2, 7), 80
elif kind == "one_dish":
    m, s, top = 1, rng.randint(2, 5), 200
elif kind == "s_two":
    m, s, top = rng.randint(2, 5), 2, 100
elif kind == "s_multiple":
    m = rng.randint(2, 4)
    s, top = m * rng.randint(1, 3), 120
    s = max(s, 2)
elif kind == "s_plus":
    m = rng.randint(2, 6)
    s, top = m + 1, 150
elif kind == "no_feast":
    m, s, top = rng.randint(1, 8), 1000, 60
elif kind == "huge":
    m, s, top = rng.randint(1, 10**9), rng.randint(2, 10**9), T
elif kind == "huge_small_m":
    m, s, top = rng.randint(1, 7), rng.randint(2, 7), T
elif kind == "huge_max":
    m, s, top = 10**9, 10**9, T
elif kind == "huge_one":
    m, s, top = 1, 2, T
print(m, s, t)
for i in range(t):
    if top == T:
        r = T - rng.randint(0, 1000) if i % 2 == 0 else rng.randint(1, T)
        l = rng.choice([1, rng.randint(1, r), max(1, r - rng.randint(0, 50))])
        x = rng.choice([1, m, rng.randint(1, m)])
    else:
        r = rng.randint(1, top)
        l = rng.choice([1, r, rng.randint(1, r), rng.randint(1, r)])
        x = rng.randint(1, m)
    print(l, r, x)
