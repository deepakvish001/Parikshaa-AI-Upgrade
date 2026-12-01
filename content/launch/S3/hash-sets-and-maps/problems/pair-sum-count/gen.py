# Args: seed n mode. Prints one test: "n K", then n ledger entries.
# |a_i| <= 10^9 and |K| <= 2 * 10^9.
# Modes:
#   random - entries -10^9..10^9; K is the sum of 2 random entries, and about n / 10 entries are
#            set to K minus another entry, so there are many pairs
#   small  - entries -20..20 and K -10..10: many equal values, so very many pairs
#   same   - every entry is the same small value v and K = 2v: the answer is n(n-1)/2
#   half   - K is even and about half the entries equal K / 2 (pairing an entry with itself is wrong)
#   neg    - entries near -10^9 and K near -2 * 10^9
#   big    - entries near +-10^9 and K = 2 * 10^9 or -2 * 10^9 or 0
#   none   - K is odd and every entry is even: the answer is 0
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "small":
    a = [rng.randint(-20, 20) for _ in range(n)]
    k = rng.randint(-10, 10)
elif mode == "same":
    v = rng.randint(-9, 9)
    a = [v] * n
    k = 2 * v
elif mode == "half":
    k = 2 * rng.randint(-5, 5)
    a = [k // 2 if rng.random() < 0.5 else rng.randint(-30, 30) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-M, -M + 1000) for _ in range(n)]
    k = a[0] + a[-1]
elif mode == "big":
    a = [rng.choice([M, -M, M - 1, -M + 1, 1, -1]) for _ in range(n)]
    k = rng.choice([2 * M, -2 * M, 0])
elif mode == "none":
    a = [2 * rng.randint(-M // 2, M // 2) for _ in range(n)]
    k = 2 * rng.randint(-M // 2, M // 2) + 1
else:
    a = [rng.randint(-M, M) for _ in range(n)]
    for _ in range(min(n, 20)):
        a[rng.randrange(n)] = a[rng.randrange(n)]
    if n >= 2:
        x, y = rng.sample(range(n), 2)
        k = a[x] + a[y]
        for _ in range(n // 10):
            i, j = rng.randrange(n), rng.randrange(n)
            if abs(k - a[j]) <= M:
                a[i] = k - a[j]
    else:
        k = 2 * a[0]
print(n, k)
print(" ".join(map(str, a)))
