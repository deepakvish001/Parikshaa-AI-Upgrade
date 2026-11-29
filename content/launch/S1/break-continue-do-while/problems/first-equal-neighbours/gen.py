# Args: seed n maxv k extra.
# Prints n step counts between 0 and maxv where no value equals the one before it,
# except: if k >= 2, the value on day k is made equal to day k - 1 (the first such day),
# and then `extra` more random days after k are made equal to the day before them too.
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, k, extra = (int(x) for x in args[:5])
rng = random.Random(seed)
a = [rng.randint(0, maxv)]
for _ in range(n - 1):
    x = rng.randint(0, maxv)
    while x == a[-1]:
        x = rng.randint(0, maxv)
    a.append(x)
if k >= 2:
    a[k - 1] = a[k - 2]
    for _ in range(extra):
        if k >= n:
            break
        j = rng.randint(k + 1, n)
        a[j - 1] = a[j - 2]
print(n)
print(" ".join(map(str, a)))
