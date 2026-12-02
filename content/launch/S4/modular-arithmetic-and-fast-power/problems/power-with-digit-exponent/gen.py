# Args: seed q total maxa mode. Prints one test: q, then q lines "a b", where b is a decimal
# string and the lengths of all b add up to at most total (the statement allows 10^5).
# Modes:
#   random - a uniform in 0..maxa, the digits split at random among the q cases
#   one    - like random, but q = 1 gets every digit (the caller passes q = 1)
#   fermat - b = k * (MOD - 1) + t with t in 0..3 and a big random k: reducing mod MOD instead
#            of MOD - 1 gives a different power, and t = 0 makes a^b = 1 for a > 0
#   zero   - a = 0 in every case: b = "0" (answer 1), or a positive multiple of MOD - 1, or random
#   nines  - every b is 9999...9 and a is random (the largest digit everywhere)
#   smalla - a is 0, 1, 2 or maxa, b random
import random
import sys

sys.set_int_max_str_digits(0)
M = 1000000007
args = sys.stdin.readline().split()
seed, q, total, maxa = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

# Split total into q lengths, each at least 1.
cuts = sorted(rng.sample(range(1, total), q - 1)) if q > 1 else []
lens = [b - a for a, b in zip([0] + cuts, cuts + [total])]


def digits(n):
    if n == 1:
        return str(rng.randint(0, 9))
    return str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(n - 1))


def multiple_of(step, n, t):
    # A number k * step + t with about n digits (at least 10).
    kd = max(1, n - 10)
    k = int(digits(kd)) or 1
    return str(k * step + t)


lines = []
for L in lens:
    a = rng.randint(0, maxa)
    if mode == "fermat":
        b = multiple_of(M - 1, L, rng.randint(0, 3))
    elif mode == "zero":
        a = 0
        b = rng.choice(["0", multiple_of(M - 1, L, 0), digits(L)])
    elif mode == "nines":
        b = "9" * L
    elif mode == "smalla":
        a = rng.choice([0, 1, 2, maxa])
        b = digits(L)
    else:
        b = digits(L)
    lines.append(f"{a} {b}")
print(q)
print("\n".join(lines))
