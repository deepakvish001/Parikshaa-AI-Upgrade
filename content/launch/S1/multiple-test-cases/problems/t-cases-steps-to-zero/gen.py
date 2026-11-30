# Args: seed t mode. Prints t, then t lines "n k".
# mode 0: small n (0..10^4) and small k (2..20). mode 1: n up to 10^18, k from 2 to 10 (small answers).
# mode 2: n and k both up to 10^18 (remainders can be huge). mode 3: n = k^p times a small number.
# mode 4: k just above or below n, near 10^18. mode 5: a mix of 0..4 with some n = 0.
# mode 6: a mix of the small-answer modes 0, 1, 3.
import random
import sys

args = sys.stdin.readline().split()
seed, t, mode = (int(x) for x in args[:3])
rng = random.Random(seed)
TOP = 10 ** 18


def one(m):
    if m == 0:
        return rng.randint(0, 10 ** 4), rng.randint(2, 20)
    if m == 1:
        return rng.randint(0, TOP), rng.randint(2, 10)
    if m == 2:
        return rng.randint(0, TOP), rng.randint(2, TOP)
    if m == 3:
        k = rng.choice([2, 3, 7, 10, 1000, 10 ** 6, 10 ** 9])
        n = rng.randint(1, 5)
        while n * k <= TOP and rng.random() < 0.9:
            n *= k
        return n, k
    if m == 4:
        n = rng.randint(TOP - 10 ** 6, TOP)
        return n, max(2, min(TOP, n + rng.randint(-3, 3)))
    if m == 5:
        if rng.random() < 0.1:
            return 0, rng.randint(2, TOP)
        return one(rng.randint(0, 4))
    return one(rng.choice([0, 1, 3]))


print(t)
for _ in range(t):
    n, k = one(mode)
    print(n, k)
