# Args: seed total mode. Prints one input: t, then t test cases (n, then n codes with 1 <= a_i <= n).
# total is the sum of n over all test cases (for 1-test modes: the single n).
# Modes:
#   small  - up to 5 tiny tests with codes 1..4 (the brute checks these)
#   equal  - 1 test, every code the same: n blocks of length 1 (a full-array clear per block is slow)
#   cycle  - 1 test, codes 1..c repeated: blocks of length c, but no 2 equal neighbours
#   perm   - 1 test, a shuffled permutation: 1 block
#   many   - tests of n = 20 with codes 1..20, up to 10^4 of them
#   repeat - tests made of a few distinct runs written twice, like 3 1 2 3 1 2
#   mixed  - random sizes, codes from a small or a full range
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
rng = random.Random(seed)


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 10)
        tests.append([rng.randint(1, min(n, 4)) for _ in range(n)])
elif mode == "equal":
    v = rng.randint(1, min(total, 9))  # 1 digit keeps the file small
    tests.append([v] * total)
elif mode == "cycle":
    c = rng.randint(2, 9)
    tests.append([i % c + 1 for i in range(total)])
elif mode == "perm":
    p = list(range(1, total + 1))
    rng.shuffle(p)
    tests.append(p)
elif mode == "many":
    for _ in range(min(10**4, total // 20)):
        tests.append([rng.randint(1, 20) for _ in range(20)])
elif mode == "repeat":
    for n in split(total, 4, 300):
        if len(tests) >= 10**4:
            break
        a = []
        while len(a) < n:
            run = rng.sample(range(1, n + 1), rng.randint(1, min(n, 8)))
            a += run + run
        tests.append(a[:n])
else:
    for n in split(total, 1, 2000):
        if len(tests) >= 10**4:
            break
        hi = min(n, rng.choice([2, 5, 30, n]))
        tests.append([rng.randint(1, hi) for _ in range(n)])
out = [str(len(tests))]
for a in tests:
    out.append(str(len(a)))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
