# Args: seed total mode. Prints one input: t, then t test cases (n, then n numbers).
# total is the sum of n over all test cases (for "perm" and "maxno": the single n).
# Modes:
#   small   - up to 6 tiny tests, about half of them permutations (the brute checks these)
#   perm    - 1 test: a shuffled permutation of 1..total (YES)
#   maxno   - 1 test of n = total with digits 1..9 only (NO), so the file stays small
#   many    - tests of n = 20 each, up to 10^4 of them: a full-array reset per test is slow
#   stale   - pairs of tests: a permutation, then the same n with 1 value missing and 1 repeated;
#             the missing value was marked by the test before, so a seen-array that is not reset says YES
#   sumtrap - non-permutations whose sum is still n(n+1)/2, and a few permutations
#   big     - mixed tests where wrong values go up to 10^7
#   mixed   - random sizes, about half permutations
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
rng = random.Random(seed)
V = 10**7


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def spoil(p, big=False):
    n = len(p)
    q = p[:]
    kind = rng.randint(0, 2)
    if n == 1 or kind == 0:
        i = rng.randrange(n)
        q[i] = rng.randint(n + 1, V if big else n + 3)
    elif kind == 1:
        i, j = rng.sample(range(n), 2)
        q[i] = q[j]
    else:
        i = rng.randrange(n)
        q[i] = rng.choice([x for x in range(1, n + 1) if x != q[i]])
    return q


def sumtrap(n):
    # change x, y (y - x >= 2) into x + 1, y - 1: the sum stays, a value repeats
    p = perm(n)
    pos = {v: i for i, v in enumerate(p)}
    x = rng.randint(1, n - 2)
    y = rng.randint(x + 2, n)
    p[pos[x]] = x + 1
    p[pos[y]] = y - 1
    return p


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        n = rng.randint(1, 8)
        p = perm(n)
        tests.append(p if rng.random() < 0.5 else spoil(p))
elif mode == "perm":
    tests.append(perm(total))
elif mode == "maxno":
    tests.append([rng.randint(1, 9) for _ in range(total)])
elif mode == "many":
    for _ in range(min(10**4, total // 20)):
        p = perm(20)
        tests.append(p if rng.random() < 0.5 else spoil(p))
elif mode == "stale":
    left = total
    while left >= 6 and len(tests) < 10**4 - 1:
        n = rng.randint(3, min(40, left // 2))
        p = perm(n)
        q = perm(n)
        i, j = rng.sample(range(n), 2)
        q[i] = q[j]  # q[i]'s old value is now missing, and p (the test before) had it
        tests.append(p)
        tests.append(q)
        left -= 2 * n
elif mode == "sumtrap":
    for n in split(total, 3, 60):
        if len(tests) >= 10**4:
            break
        tests.append(sumtrap(n) if n >= 3 and rng.random() < 0.8 else perm(n))
else:
    big = mode == "big"
    for n in split(total, 1, 200):
        if len(tests) >= 10**4:
            break
        p = perm(n)
        tests.append(p if rng.random() < 0.5 else spoil(p, big))
out = [str(len(tests))]
for a in tests:
    out.append(str(len(a)))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
