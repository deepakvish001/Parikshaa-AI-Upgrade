# Args: seed total mode. Prints one input: t, then t tests ("n", then a log of n '+'/'-').
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small  - up to 6 tests, n <= 10 (the brute checks these)
#   dip    - logs that go below their final total in the middle (a final-total-only answer fails)
#   many   - many tiny tests: the lowest point must be reset for every log
#   minus  - 1 test of only '-'
#   plus   - 1 test of only '+'
#   wave   - 1 test of long climbs and falls
#   random - random sizes and mixes
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def split(total, lo, hi):
    sizes = []
    while total > 0 and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def mix(n, p):
    return "".join("+" if rng.random() < p else "-" for _ in range(n))


def dip(n):
    # mostly leaving first, then mostly arriving: the lowest point comes in the middle
    a = rng.randint(1, max(1, n // 2))
    return mix(a, 0.25) + mix(n - a, 0.75)


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        tests.append(mix(rng.randint(1, 10), rng.choice([0.3, 0.5, 0.7])))
elif mode == "dip":
    for n in split(total, 2, 5000):
        tests.append(dip(n))
elif mode == "many":
    for n in split(total, 1, 8):
        tests.append(mix(n, rng.choice([0.2, 0.5, 0.8])))
elif mode == "minus":
    tests.append("-" * total)
elif mode == "plus":
    tests.append("+" * total)
elif mode == "wave":
    s = []
    while len(s) < total:
        s += [rng.choice("+-")] * rng.randint(1, 3000)
    tests.append("".join(s[:total]))
else:
    for n in split(total, 1, 6000):
        tests.append(mix(n, rng.choice([0.3, 0.45, 0.5, 0.55, 0.7])))
out = [str(len(tests))]
for s in tests:
    out.append(str(len(s)))
    out.append(s)
print("\n".join(out))
