# Args: seed n d mode. Prints one test. d = 0 means a random d in 2..10.
# Modes:
#   small - values 1..30 (the brute checks these)
#   tiny  - values 1..9: short lines, so n can be 10^5 and the output stays under 1 MiB
#   big   - values anywhere in 1..10^6 (keep n <= 50000 so the output stays under 1 MiB)
#   runs  - blocks of 1 to 4 values in a row that are all divisible by d (breaks an index loop
#           that skips the item after each erase)
#   back  - the first half is never divisible by d, the second half always is (each erase that
#           searches from the front walks past the whole first half)
#   all   - every value is divisible by d (everything is removed)
import random
import sys

args = sys.stdin.readline().split()
seed, n, d = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)
if d == 0:
    d = rng.randint(2, 10)


def multiple(top):
    return d * rng.randint(1, max(1, top // d))


def not_multiple(top):
    while True:
        x = rng.randint(1, top)
        if x % d != 0:
            return x


values = []
if mode == "runs":
    while len(values) < n:
        values.extend(multiple(60) for _ in range(rng.randint(1, 4)))
        values.extend(not_multiple(60) for _ in range(rng.randint(0, 2)))
    values = values[:n]
elif mode == "back":
    values = [not_multiple(9) for _ in range(n // 2)] + [multiple(9 * d) for _ in range(n - n // 2)]
elif mode == "all":
    values = [multiple(9 * d) for _ in range(n)]
else:
    top = {"tiny": 9, "big": 10 ** 6}.get(mode, 30)
    values = [rng.randint(1, top) for _ in range(n)]
print(n, d)
print(" ".join(map(str, values)))
