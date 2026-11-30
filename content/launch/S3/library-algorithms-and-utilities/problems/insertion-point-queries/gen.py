# Args: seed n q mode. Prints one test: n scores in non-decreasing order, then q scores x.
# Modes:
#   random  - scores anywhere in 0..10^9, x anywhere in 0..10^9
#   small   - scores 0..9, x 0..10 (many copies; the brute checks these)
#   dup     - 6 different scores, each with a long run of copies; x is a score or 1 off
#   flat    - every score equal; x is that score or 1 off
#   present - x is always 1 of the scores (Arrays.binarySearch may land on any copy)
#   absent  - x is never a score (decoding -(ins) - 1 matters on every line)
#   digit   - scores 0..9, x 0..10 (short numbers, so n and q can be 10^5)
#   anti    - scores 0..9, every x is 10, above every score (a scan per query walks all n)
#   anti9   - scores 0..9 with few 9s at the end, every x is 9
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9
if mode in ("small", "digit", "anti"):
    a = [rng.randint(0, 9) for _ in range(n)]
elif mode == "anti9":
    a = [rng.randint(0, 8) for _ in range(n - 3)] + [9] * min(3, n)
    a = a[:n]
elif mode == "dup":
    kinds = rng.sample(range(1, M), 6)
    a = [rng.choice(kinds) for _ in range(n)]
elif mode == "flat":
    a = [rng.randint(1, M - 1)] * n
else:
    a = [rng.randint(0, M) for _ in range(n)]
a.sort()
have = set(a)
xs = []
for _ in range(q):
    if mode in ("small", "digit"):
        x = rng.randint(0, 10)
    elif mode == "anti":
        x = 10
    elif mode == "anti9":
        x = 9
    elif mode in ("dup", "flat"):
        x = rng.choice(a) + rng.choice((-1, 0, 0, 1))
    elif mode == "present":
        x = rng.choice(a)
    elif mode == "absent":
        while True:
            x = rng.choice((rng.randint(0, M), rng.choice(a) + rng.choice((-1, 1))))
            if 0 <= x <= M and x not in have:
                break
    else:
        x = rng.randint(0, M)
    xs.append(x)
print(n, q)
print(" ".join(map(str, a)))
print("\n".join(map(str, xs)))
