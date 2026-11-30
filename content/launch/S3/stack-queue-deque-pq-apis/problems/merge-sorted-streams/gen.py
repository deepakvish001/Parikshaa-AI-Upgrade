# Args: seed m N mode. Prints one test: m, then m lines "L v_1 ... v_L" with each list sorted.
# The N values are spread over the m lists at random (some lists may be empty, every list gets at
# least 1 value when N >= m and mode is not "empties"). Modes:
#   small    - values -9..9, many ties (the brute checks these)
#   random   - values in -10^6..10^6 (short numbers, so N = 10^5 stays under 1 MiB)
#   extreme  - values within 1000 of -2 * 10^9 or 2 * 10^9 in every list (keep N <= 6 * 10^4)
#   ones     - every list has exactly 1 value (needs m = N): the most heads at once
#   empties  - about half of the lists are empty
#   blocks   - list i holds values from its own range, so lists do not interleave
import random
import sys

args = sys.stdin.readline().split()
seed, m, N = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 2 * 10**9

if mode == "ones":
    lens = [1] * m
else:
    if mode == "empties":
        live = sorted(rng.sample(range(m), max(1, min(N, m // 2))))
    else:
        live = list(range(m))
    k = len(live)
    base = [1] * k if N >= k else [0] * k
    extra = N - sum(base)
    for _ in range(extra):
        base[rng.randrange(k)] += 1
    lens = [0] * m
    for idx, L in zip(live, base):
        lens[idx] = L


def value():
    if mode == "small":
        return rng.randint(-9, 9)
    if mode == "extreme":
        return rng.choice([-M + rng.randint(0, 1000), M - rng.randint(0, 1000)])
    if mode == "ones":
        return rng.randint(-9999, 9999)
    return rng.randint(-10**6, 10**6)


lines = [str(m)]
span = (2 * M) // max(1, m)
for i, L in enumerate(lens):
    if mode == "blocks":
        lo = -M + i * span
        vals = sorted(rng.randint(lo, lo + span - 1) for _ in range(L))
    else:
        vals = sorted(value() for _ in range(L))
    lines.append(" ".join(map(str, [L] + vals)))
print("\n".join(lines))
