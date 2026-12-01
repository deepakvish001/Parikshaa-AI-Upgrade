# Args: seed nlo nhi [kmode]. Prints one test "n k" with n random in nlo..nhi.
# kmode for k: any (default, 1..n), mid (n // 2 or n // 2 + 1, the most teams), small (1 or 2),
#              big (n - 1 or n), one (k = 1), all (k = n).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
if mode == "mid":
    k = rng.choice([n // 2, n // 2 + 1]) if n > 1 else 1
elif mode == "small":
    k = rng.randint(1, min(2, n))
elif mode == "big":
    k = rng.randint(max(1, n - 1), n)
elif mode == "one":
    k = 1
elif mode == "all":
    k = n
else:
    k = rng.randint(1, n)
k = max(1, min(k, n))
assert 1 <= k <= n <= 17
print(n, k)
