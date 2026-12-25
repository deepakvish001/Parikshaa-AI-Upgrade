import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
names = ["Asha", "Ravi", "Meena", "Imran", "Kiran", "Pooja", "Dev", "Sana", "Tara", "Om"]
print(t)
left = total
for i in range(t):
    n = max(1, left // (t - i))
    left -= n
    if kind == "small":
        tokens = rng.sample(range(1, n + 1), n)
    elif kind == "sorted":
        tokens = sorted(rng.sample(range(0, 3 * n + 1), n))
    else:
        tokens = rng.sample(range(0, 100001), n)
    lo = rng.randrange(n)
    hi = rng.randrange(lo, n)
    p = rng.randint(1, n)
    q = rng.randint(p, n)
    if kind == "wide":
        lo, hi, p, q = 0, n - 1, 1, n
    print(n, tokens[lo], tokens[hi], p, q, rng.choice(tokens))
    print("token,name,amount")
    for token in tokens:
        print(f"{token},{rng.choice(names)},{rng.randint(0, 100000)}")
