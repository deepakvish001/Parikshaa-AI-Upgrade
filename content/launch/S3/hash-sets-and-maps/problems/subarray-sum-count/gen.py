# Args: seed n mode [v]. Prints one test: "n k" and the n daily totals.
# Modes (k is usually the total of a random stretch, so the answer is at least 1):
#   small - days from -v..v (default 3), k from -v..v: many matches, the brute checks these
#   random - days from -v..v (default 10^6)
#   zeros  - every day is 0 and k = 0: every stretch counts, n * (n + 1) / 2 in all
#   wrap   - days from 1..v (default 10^5), so the running total passes 2^31 after a few
#            thousand days, and k is a long stretch across that point: catches an int running total
#   big    - days from -10^9..10^9 (keep n <= 8 * 10^4 so the input stays under 1 MiB)
#   bigpos - days near 10^9, k = 3 * 10^9-ish: totals overflow int at once
#   wave   - days alternate +v and -v with noise: the total keeps coming back to the same
#            values, many equal prefix sums, and a window that shrinks on "too big" fails
#   pos    - days from 1..v only (a sliding window would work here)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
v = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
B = 10**9
k = None
if mode == "small":
    v = v or 3
    a = [rng.randint(-v, v) for _ in range(n)]
    k = rng.randint(-v, v)
elif mode == "zeros":
    a = [0] * n
    k = 0
elif mode == "wrap":
    v = v or 10**5
    a = [rng.randint(1, v) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(-B, B) for _ in range(n)]
elif mode == "bigpos":
    a = [rng.randint(B - 10, B) for _ in range(n)]
elif mode == "wave":
    v = v or 1000
    a = []
    for i in range(n):
        a.append((v if i % 2 == 0 else -v) + rng.randint(-1, 1))
elif mode == "pos":
    v = v or 100
    a = [rng.randint(1, v) for _ in range(n)]
else:
    v = v or 10**6
    a = [rng.randint(-v, v) for _ in range(n)]
if k is None and mode == "wrap" and n >= 10:
    # a long stretch from the first fifth to the second half: it crosses the point where the
    # running total passes 2^31, so a wrapped int total gets its difference wrong
    l = rng.randrange(n // 5)
    r = rng.randrange(n // 2, n)
    k = sum(a[l:r + 1])
if k is None:
    l = rng.randrange(n)
    r = rng.randrange(l, min(n, l + rng.choice([1, 3, 10, 100, n])))
    k = sum(a[l:r + 1])
print(n, k)
print(" ".join(map(str, a)))
