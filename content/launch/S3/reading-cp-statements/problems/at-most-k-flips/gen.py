# Args: seed total mode. Prints one input: t, then t test cases ("n k", then a 0/1 string of length n).
# total is the sum of n over all test cases (for 1-test modes: the single n).
# Modes:
#   small    - up to 5 tiny tests, any k from 0 to n (the brute checks these)
#   ones     - 1 test, almost all 1s and a small k: every window is long (O(n^2) is slow)
#   fewzeros - tests with fewer 0s than k: "exactly k flips" finds no window
#   alt      - tests like 0101..., where the best stretch joins many short runs
#   dense    - tests with mostly 0s
#   many     - tests of n = 20, up to 10^4 of them
#   random   - random sizes, random density, random k
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def bits(n, p_one):
    return "".join("1" if rng.random() < p_one else "0" for _ in range(n))


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 12)
        tests.append((rng.randint(0, n), bits(n, rng.random())))
elif mode == "ones":
    s = ["1"] * total
    for _ in range(rng.randint(0, 3)):
        s[rng.randrange(total)] = "0"
    tests.append((rng.randint(0, 2), "".join(s)))
elif mode == "fewzeros":
    for n in split(total, 1, 3000):
        if len(tests) >= 10**4:
            break
        s = bits(n, 0.97)
        z = s.count("0")
        tests.append((rng.randint(min(n, z + 1), n), s))
elif mode == "alt":
    for n in split(total, 2, 5000):
        if len(tests) >= 10**4:
            break
        s = "".join("01"[i % 2] for i in range(n))
        tests.append((rng.randint(0, n // 4), s))
else:
    sizes = [20] * min(10**4, total // 20) if mode == "many" else split(total, 1, 5000)
    for n in sizes:
        if len(tests) >= 10**4:
            break
        p = rng.uniform(0.0, 0.3) if mode == "dense" else rng.random()
        s = bits(n, p)
        tests.append((rng.randint(0, n) if rng.random() < 0.3 else rng.randint(0, max(0, n // 20)), s))
out = [str(len(tests))]
for k, s in tests:
    out.append(f"{len(s)} {k}")
    out.append(s)
print("\n".join(out))
