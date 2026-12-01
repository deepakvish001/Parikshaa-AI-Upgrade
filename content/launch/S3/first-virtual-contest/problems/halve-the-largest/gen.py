# Args: seed mode n k v. Prints one input: t, then t tests ("n k", then n prices).
# Modes:
#   small  - up to 6 tiny tests: n from 1 to 8, k from 1 to 12, prices from 1 to v (the brute checks these)
#   many   - many short tests, the sum of n about n, the sum of k at most k; prices up to v
#   one    - 1 test with n prices from 1 to v and k coupons
#   high   - 1 test with n prices near v (v - 1000 .. v): the total passes 2^31 when n is large
#   tower  - 1 test: 1 price near v and n - 1 small prices, so the same item keeps the top spot
#   equal  - 1 test: all n prices equal to v
#   tmax   - 10^4 carts, each with n prices from 1 to v and k coupons (use n = k = 10)
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), args[1]
n = int(args[2]) if len(args) > 2 else 5
k = int(args[3]) if len(args) > 3 else 3
v = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)
tests = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        m = rng.randint(1, 8)
        tests.append((rng.randint(1, 12), [rng.randint(1, v) for _ in range(m)]))
elif mode == "many":
    left_n, left_k = n, k
    while left_n > 0 and left_k > 0 and len(tests) < 10**4:
        m = min(left_n, rng.randint(1, 30))
        c = min(left_k, rng.randint(1, 40))
        tests.append((c, [rng.randint(1, v) for _ in range(m)]))
        left_n -= m
        left_k -= c
elif mode == "high":
    tests.append((k, [rng.randint(v - 1000, v) for _ in range(n)]))
elif mode == "tower":
    a = [rng.randint(1, 50) for _ in range(n - 1)] + [rng.randint(v - 1000, v)]
    rng.shuffle(a)
    tests.append((k, a))
elif mode == "tmax":
    for _ in range(10**4):
        tests.append((k, [rng.randint(1, v) for _ in range(n)]))
elif mode == "equal":
    tests.append((k, [v] * n))
else:
    tests.append((k, [rng.randint(1, v) for _ in range(n)]))
out = [str(len(tests))]
for c, a in tests:
    out.append(f"{len(a)} {c}")
    out.append(" ".join(map(str, a)))
print("\n".join(out))
