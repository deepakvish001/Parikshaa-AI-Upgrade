# Args: seed t mode. Prints one test: t, then t lines "n d".
# Modes:
#   small  - n from 1 to 12, d from 0 to the total + 3 (the brute checks it)
#   mix    - about 10^5 weights in all; d feasible, of the wrong parity, or too big
#   parity - d <= total but total + d odd: every answer is -1
#   ok     - every test has a split; d anywhere from its smallest value up to the total
#   zero   - d = 0 or 1 (2 equal pans when possible)
#   full   - d = total: every weight on the left pan
#   over   - d = total + 1, + 2 or far larger, up to 10^10
#   many   - n from 1 to 10 in every test
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 100000


def pick_d(n, kind):
    total = n * (n + 1) // 2
    if kind == "ok":
        d = rng.randint(0, total)
        if (total + d) % 2:
            d = d - 1 if d > 0 else d + 1
        return d
    if kind == "parity":
        if total == 1:
            return 0
        d = rng.randint(0, total)
        if (total + d) % 2 == 0:
            d = d - 1 if d > 0 else d + 1
        return d
    if kind == "zero":
        return rng.choice([0, 1])
    if kind == "full":
        return total
    if kind == "over":
        return rng.choice([total + 1, total + 2, rng.randint(total + 1, 10 ** 10)])
    return pick_d(n, rng.choice(["ok", "ok", "parity", "over", "full"]))


rows = []
each = max(1, BUDGET // t)
for _ in range(t):
    if mode == "small":
        n = rng.randint(1, 12)
        d = rng.randint(0, n * (n + 1) // 2 + 3)
    elif mode == "many":
        n = rng.randint(1, 10)
        d = pick_d(n, "mix")
    else:
        n = each if mode != "mix" else rng.randint(1, each)
        if mode == "parity" and n * (n + 1) // 2 == 1:
            n = 2
        d = pick_d(n, mode)
    rows.append(f"{n} {d}")
print(str(t) + "\n" + "\n".join(rows))
