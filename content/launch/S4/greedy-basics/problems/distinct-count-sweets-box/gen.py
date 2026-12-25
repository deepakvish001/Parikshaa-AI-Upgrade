# Args: seed n mode [V]. Prints one test: n, then the n counts.
# Size note: the stated limits are n <= 2 * 10^5 and c[i] <= 10^9. A test at both limits would be about
# 2.2 MB, over the 900 KB input cap, so the tests with n near 2 * 10^5 use counts with at most 3 digits,
# the tests with n = 1.2 * 10^5 use counts up to 99999, and the tests with 10-digit counts stop at
# 8 * 10^4 kinds.
# mode (all counts in 1..V; V defaults to 10^9):
#   rand     - uniform in 1..V
#   same     - every count equal to V: the most sweets to remove
#   few      - uniform in 1..5: many clashes, most kinds end at 0
#   distinct - n different counts: nothing to remove
#   pairs    - every count appears twice (V, V, V - 1, V - 1, ...): the lowered ones chain into each other
#   ones     - mostly 1s with a few bigger counts: the floor at 0 matters
#   clump    - counts in a narrow band near V: long chains of lowering
#   shuffled - like clump, but in a random order (catches forgetting to sort)
#   cascade  - every count 1..V-1 once and all other kinds equal to V (V <= n): a lowered kind lands on
#              counts that are already taken (catches "lower by 1 and stop")
#   floor    - counts 1..V with V far below n: most kinds must go completely (catches a limit below 0)
#   levels   - a few big counts far apart, each shared by many kinds (catches one running limit that
#              is not reset to the next smaller count)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
V = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)

if mode == "rand":
    c = [rng.randint(1, V) for _ in range(n)]
elif mode == "same":
    c = [V] * n
elif mode == "few":
    c = [rng.randint(1, min(5, V)) for _ in range(n)]
elif mode == "distinct":
    c = rng.sample(range(1, V + 1), n)
elif mode == "pairs":
    c = [max(1, V - i // 2) for i in range(n)]
    c.sort()
elif mode == "ones":
    c = [1 if rng.random() < 0.8 else rng.randint(1, V) for _ in range(n)]
elif mode == "clump":
    lo = max(1, V - max(1, n // 3))
    c = sorted((rng.randint(lo, V) for _ in range(n)), reverse=True)
elif mode == "shuffled":
    lo = max(1, V - max(1, n // 3))
    c = [rng.randint(lo, V) for _ in range(n)]
    rng.shuffle(c)
elif mode == "cascade":
    top = max(1, min(V, n))
    c = list(range(1, top)) + [top] * (n - top + 1)
    rng.shuffle(c)
elif mode == "floor":
    hi = max(1, min(V, n // 100))
    c = [rng.randint(1, hi) for _ in range(n)]
elif mode == "levels":
    levels = [V // k for k in range(1, 9)]
    c = [max(1, rng.choice(levels)) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, c)) + "\n")
