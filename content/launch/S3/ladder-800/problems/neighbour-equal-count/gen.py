# Args: seed total mode. Prints one input: t, then t tests ("n", then the string of n letters).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small - up to 6 tests with n <= 10 and letters a..c (the brute checks these)
#   edge0 - many tiny tests: n = 1, and strings whose first and last letters match
#   runs  - long runs of 1 letter, odd and even lengths
#   same  - 1 test: n copies of 1 letter
#   alt   - 1 test with no 2 equal neighbours (answer 0)
#   random - random sizes, letters from a random small alphabet
import random
import string
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = string.ascii_lowercase


def split(total, lo, hi):
    sizes = []
    while total > 0 and len(sizes) < 10**4:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def runs_string(n):
    out = []
    prev = ""
    while len(out) < n:
        c = rng.choice([x for x in L[:5] if x != prev])
        k = rng.choice([1, 1, 2, 3, rng.randint(1, 40), rng.randint(1, 5000)])
        out += [c] * k
        prev = c
    return "".join(out[:n])


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        n = rng.randint(1, 10)
        tests.append("".join(rng.choice("abc") for _ in range(n)))
elif mode == "edge0":
    for n in split(total, 1, 6):
        if n == 1 or rng.random() < 0.3:
            tests.append(rng.choice(L) * n if rng.random() < 0.3 else "".join(rng.choice("ab") for _ in range(n)))
        else:
            c = rng.choice("ab")
            mid = "".join(rng.choice("ab") for _ in range(n - 2))
            tests.append(c + mid + c if n >= 2 else c)
elif mode == "runs":
    for n in split(total, 1, 20000):
        tests.append(runs_string(n))
elif mode == "same":
    tests.append(rng.choice(L) * total)
elif mode == "alt":
    s = [rng.choice(L)]
    while len(s) < total:
        s.append(rng.choice([x for x in L if x != s[-1]]))
    tests.append("".join(s))
else:
    for n in split(total, 1, 6000):
        k = rng.choice([1, 2, 3, 26])
        tests.append("".join(rng.choice(L[:k]) for _ in range(n)))
out = [str(len(tests))]
for s in tests:
    out.append(str(len(s)))
    out.append(s)
print("\n".join(out))
