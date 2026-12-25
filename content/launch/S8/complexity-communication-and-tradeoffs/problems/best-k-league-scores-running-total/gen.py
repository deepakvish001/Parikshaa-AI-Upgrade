import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n k mode. mode "small" 1..9, "big" near 10^9, "any" 1..10^9,
# "rising" each score beats all before, "falling" no later score counts,
# "twolevel" only two near-equal huge values, "latebig" small first then huge.


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, mode = A[1], A[2], A[3]
if mode == "small":
    scores = arr(n, 1, 9)
elif mode == "big":
    scores = arr(n, 9 * 10**8, 10**9)
elif mode == "rising":
    scores = sorted(rng.sample(range(1, 10**9), n))
elif mode == "falling":
    scores = sorted(rng.sample(range(1, 10**9), n), reverse=True)
elif mode == "twolevel":
    scores = arr(n, 10**9 - 1, 10**9)
elif mode == "latebig":
    scores = arr(n * 3 // 4, 1, 1000) + arr(n - n * 3 // 4, 9 * 10**8, 10**9)
else:
    scores = arr(n, 1, 10**9)
print(n, k)
print(*scores)
