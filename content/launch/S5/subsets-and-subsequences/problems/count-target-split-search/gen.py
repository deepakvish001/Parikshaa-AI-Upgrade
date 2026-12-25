# Args: seed n lo hi [mode]. Prints one test: n values in lo..hi and a target k.
# Modes (they choose k, and sometimes the values):
#   hit    (default) k is the sum of a random subset, so the answer is at least 1.
#   zero   k = 0 (the empty subset always counts).
#   miss   every value is made even and k is odd: the answer is 0.
#   pairs  the values come in pairs v, -v (n is made even by the caller), k = 0.
#   few    the values are drawn from only 3 numbers in lo..hi: many equal sums; k is a random subset's sum.
#   mid    k is half the total of all values (rounded down).
#   inside k is the sum of a random non-empty subset of the first half: the right part is empty.
#   any    k is uniform in the range of possible sums (often no subset hits it).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "hit"
rng = random.Random(seed)
assert 1 <= n <= 40 and -10**9 <= lo <= hi <= 10**9

if mode == "few":
    pool = [rng.randint(lo, hi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "pairs":
    assert n % 2 == 0
    a = []
    for _ in range(n // 2):
        v = rng.randint(max(0, lo), hi)
        a += [v, -v]
    rng.shuffle(a)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]

if mode == "miss":
    a = [v if v % 2 == 0 else (v - 1 if v - 1 >= lo else v + 1) for v in a]
    assert all(v % 2 == 0 for v in a)
    k = rng.randrange(-10**9, 10**9) * 2 + 1
elif mode in ("zero", "pairs"):
    k = 0
elif mode == "mid":
    k = sum(a) // 2
elif mode == "inside":
    k = sum(rng.sample(a[:n // 2], rng.randint(1, max(1, n // 2))))
elif mode == "any":
    k = rng.randint(sum(v for v in a if v < 0), sum(v for v in a if v > 0))
else:
    k = sum(v for v in a if rng.random() < 0.5)

assert abs(k) <= 4 * 10**10 and all(abs(v) <= 10**9 for v in a)
print(n, k)
print(" ".join(map(str, a)))
