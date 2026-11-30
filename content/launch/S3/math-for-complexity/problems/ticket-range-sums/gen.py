# Args: seed q mode. Prints one test.
# Modes:
#   small  - l, r in -50..50 (brute can check it)
#   tiny   - l, r in -99..99 (short lines, so q can be 10^5 and the input stays under 1 MiB)
#   random - l, r anywhere in -10^9..10^9
#   wide   - l near -10^9 and r near 10^9: about 2 * 10^9 numbers per strip (breaks a loop)
#   odd    - anywhere in -10^9..10^9, but l + r is always odd (breaks dividing first)
#   high   - l, r in 5 * 10^8..10^9 (breaks 32-bit arithmetic)
import random
import sys

LIMIT = 10 ** 9
args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def pair():
    if mode == "small":
        a, b = rng.randint(-50, 50), rng.randint(-50, 50)
    elif mode == "tiny":
        a, b = rng.randint(-99, 99), rng.randint(-99, 99)
    elif mode == "wide":
        return rng.randint(-LIMIT, -LIMIT + 10 ** 6), rng.randint(LIMIT - 10 ** 6, LIMIT)
    elif mode == "high":
        a, b = rng.randint(LIMIT // 2, LIMIT), rng.randint(LIMIT // 2, LIMIT)
    elif mode == "odd":
        while True:
            a, b = rng.randint(-LIMIT, LIMIT), rng.randint(-LIMIT, LIMIT)
            if (a + b) % 2 != 0:
                break
    else:
        a, b = rng.randint(-LIMIT, LIMIT), rng.randint(-LIMIT, LIMIT)
    return min(a, b), max(a, b)


lines = [str(q)]
for _ in range(q):
    l, r = pair()
    lines.append(f"{l} {r}")
print("\n".join(lines))
