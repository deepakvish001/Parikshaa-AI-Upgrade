# Args: seed n [mode]. Prints one test: the numbers 1..n with one number repeated and one missing.
# Modes: random (default), missn (n is the missing number), miss1 (1 is missing), repn (n is repeated),
#        adjacent (the two numbers differ by 1), sorted (the list is in increasing order).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "missn":
    m = n
    r = rng.randint(1, n - 1)
elif mode == "miss1":
    m = 1
    r = rng.randint(2, n)
elif mode == "repn":
    r = n
    m = rng.randint(1, n - 1)
elif mode == "adjacent":
    r = rng.randint(1, n - 1)
    m = r + 1
    if rng.random() < 0.5:
        r, m = m, r
else:
    r, m = rng.sample(range(1, n + 1), 2)
a = [v for v in range(1, n + 1) if v != m] + [r]
if mode == "sorted":
    a.sort()
else:
    rng.shuffle(a)
print(n)
print(" ".join(map(str, a)))
