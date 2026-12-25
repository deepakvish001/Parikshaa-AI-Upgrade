import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def nines(length, spice):
    s = [("9" if rng.random() > spice else str(rng.randint(0, 9))) for _ in range(length)]
    return int("".join(s))
BIG = 10**18
c = rng.randint(0, 4)
if kind == "small":
    l = rng.randint(1, 300)
    r = l + rng.randint(0, 800)
    k = rng.randint(0, 2000)
elif kind == "tiny_c0":
    l = rng.randint(1, 50)
    r = l + rng.randint(0, 500)
    k = rng.randint(0, 99999)
    c = 0
elif kind == "longk":
    l = rng.randint(1, 200)
    r = l + rng.randint(0, 900)
    k = max(0, nines(rng.randint(5, 18), 0.1))
    c = rng.randint(0, 18)
elif kind == "boundary":
    p = 10 ** rng.randint(2, 17)
    l = max(1, p - rng.randint(1, 400))
    r = p + rng.randint(0, 400)
    k = rng.choice([1, 5, 9, 99, p - 1, p // 2, nines(rng.randint(1, 18), 0.2)])
    c = rng.randint(0, 18)
elif kind == "top":
    r = BIG - rng.randint(0, 3)
    l = r - rng.randint(0, 800)
    k = rng.choice([BIG, BIG - 1, nines(18, 0.1), rng.randint(0, BIG)])
    c = rng.randint(0, 18)
elif kind == "high":
    l = rng.randint(10**17, BIG - 1000)
    r = l + rng.randint(0, 900)
    k = nines(rng.randint(10, 18), 0.3)
    c = rng.randint(1, 9)
elif kind == "wide":
    l = rng.randint(1, 1000)
    r = BIG - rng.randint(0, 1000)
    k = rng.randint(0, BIG)
    c = rng.randint(0, 6)
elif kind == "widenines":
    l = rng.randint(1, 10**9)
    r = rng.randint(10**17, BIG)
    k = nines(rng.randint(9, 18), 0.15)
    c = rng.randint(2, 18)
print(l, r, k, c)
