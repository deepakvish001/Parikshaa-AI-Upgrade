# Args: seed total mode. Prints one input: t, then t tests ("n", then a string of n letters R and G).
# total is the sum of n over all tests (for 1-test modes: the single n).
# Modes:
#   small  - up to 5 tiny tests, n 1..10 (the brute checks these)
#   green  - even n with more G than R: "(r - g) / 2" goes negative
#   odd    - many tests, most of them with odd n
#   same   - strings of 1 letter only
#   many   - 10^4 tests of n = 20
#   one    - 1 test of size total, random bias
#   random - random sizes and biases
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


def caps(n, p_red):
    return "".join("R" if rng.random() < p_red else "G" for _ in range(n))


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 10)
        tests.append(caps(n, rng.random()))
elif mode == "green":
    for n in split(total, 2, 4000):
        if n % 2 == 1:
            n -= 1
        if n == 0:
            continue
        s = caps(n, rng.uniform(0.0, 0.45))
        tests.append(s)
elif mode == "odd":
    for n in split(total, 1, 400):
        if n % 2 == 0 and rng.random() < 0.8 and n > 1:
            n -= 1
        tests.append(caps(n, rng.random()))
elif mode == "same":
    for n in split(total, 1, 5000):
        tests.append(rng.choice("RG") * n)
else:
    if mode == "many":
        sizes = [20] * min(10**4, total // 20)
    elif mode == "one":
        sizes = [total]
    else:
        sizes = split(total, 1, 8000)
    for n in sizes:
        tests.append(caps(n, rng.choice([0.0, 0.1, 0.5, 0.5, 0.9, 1.0, rng.random()])))
out = [str(len(tests))]
for s in tests:
    out.append(str(len(s)))
    out.append(s)
print("\n".join(out))
