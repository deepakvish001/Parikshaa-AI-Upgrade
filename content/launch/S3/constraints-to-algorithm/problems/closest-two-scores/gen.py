# Args: seed n mode. Prints one test.
# Modes:
#   small  - values in -20..20 (the brute can check it; repeats likely)
#   spread - n distinct values in -10^6..10^6 (small n only, gaps are large)
#   random - values anywhere in -10^9..10^9 (n up to about 8 * 10^4 keeps the input under 1 MiB)
#   dense  - n distinct values from -9999..99999, shuffled (short numbers, n up to 10^5, gaps near 1)
#   dup    - values in -999..999 (n up to 2 * 10^5, repeats are certain, answer 0)
#   gapped - distinct multiples of 1000 in -10^9..10^9 plus one hidden close pair, shuffled
import random
import sys

LIMIT = 10 ** 9
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    a = [rng.randint(-20, 20) for _ in range(n)]
elif mode == "spread":
    a = rng.sample(range(-10 ** 6, 10 ** 6 + 1), n)
elif mode == "dense":
    a = rng.sample(range(-9999, 100000), n)
elif mode == "dup":
    a = [rng.randint(-999, 999) for _ in range(n)]
elif mode == "gapped":
    a = [1000 * k for k in rng.sample(range(-LIMIT // 1000, LIMIT // 1000), n - 1)]
    base = rng.choice(a)
    a.append(base + rng.randint(1, 999))
    rng.shuffle(a)
else:
    a = [rng.randint(-LIMIT, LIMIT) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
