import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   swaps: many disjoint neighbour swaps, cheap swap
#   dearswap: a swap costs more than removing and adding
#   between: swapped pairs with jars missing around them
#   cheapremove: adding is dear and removing is cheap
#   apart: nothing shared, the largest total
if isinstance(A[1], str):
    mode = A[1]
    s = [rng.choice("abc") for _ in range(1000)]
    t = s[:]
    p, q, w = 100, 100, 1
    for i in range(0, 999, 2):
        if rng.random() < 0.6:
            t[i], t[i + 1] = t[i + 1], t[i]
    if mode == "dearswap":
        p, q, w = 3, 4, 100000
    elif mode == "between":
        t = [x for i, x in enumerate(t) if i % 10] 
        p, q, w = 5, 5, 1
    elif mode == "cheapremove":
        t = [rng.choice("abc") for _ in range(600)]
        p, q, w = 100000, 1, 50000
    elif mode == "apart":
        s, t = ["a"] * 1000, ["b"] * 1000
        p, q, w = 100000, 100000, 1
    print("".join(s))
    print("".join(t))
    print(p, q, w)
    sys.exit()

n, m, alpha, hi = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
s = [rng.choice(letters) for _ in range(n)]
t = [s[i] if i < n else rng.choice(letters) for i in range(m)]
for i in range(m - 1):
    if rng.random() < 0.3:
        t[i], t[i + 1] = t[i + 1], t[i]
    elif rng.random() < 0.15:
        t[i] = rng.choice(letters)
print("".join(s))
print("".join(t))
print(rng.randint(1, hi), rng.randint(1, hi), rng.randint(1, hi))
