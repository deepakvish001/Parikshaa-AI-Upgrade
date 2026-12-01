# Args: seed q mode. Prints one test: "q k a b", then q lines "l r".
# Modes:
#   small  - k, a, b from 1 to 12, l from 1 to 60, r - l from 0 to 40 (the brute checks it)
#   far    - k, a, b anywhere up to 10^18 (any size), l anywhere up to 10^18, r - l at most
#            60 (the brute still checks it)
#   starts - small k, a, b, and every l is a multiple of k, a or b (catches a lost start)
#   big    - k, a, b of any size up to 10^18, l and r of any size up to 10^18
#   wrap   - a and b large, with an lcm past 2^63 that wraps in 64 bits to a positive
#            number below 10^17; ranges long enough to hold multiples of that number
#   many   - q up to 10^5 with every number at most 999 (keeps the input under 1 MiB)
import random
import sys

TOP = 10 ** 18
args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)


def any_size(lo=1, hi=TOP):
    # a number with a random count of digits, so small and huge values both appear
    e = rng.randint(0, 18)
    top = min(hi, 10 ** e * 10 - 1)
    return rng.randint(lo, max(lo, top)) if top >= lo else lo


def coprime_big():
    while True:
        a = rng.randint(10 ** 9, TOP)
        b = rng.randint(10 ** 9, TOP)
        x, y = a, b
        while y:
            x, y = y, x % y
        if x == 1 and a * b > 2 ** 63:
            return a, b


if mode == "small":
    k, a, b = rng.randint(1, 12), rng.randint(1, 12), rng.randint(1, 12)
elif mode == "starts":
    k, a, b = rng.randint(2, 30), rng.randint(2, 30), rng.randint(2, 30)
elif mode == "many":
    k, a, b = rng.randint(1, 999), rng.randint(1, 999), rng.randint(1, 999)
elif mode == "wrap":
    k = any_size()
    while True:
        if rng.random() < 0.5:
            a, b = coprime_big()
        else:
            a = rng.randint(10 ** 9, 10 ** 10)
            b = rng.randint(TOP // 2, TOP)
        x, y = a, b
        while y:
            x, y = y, x % y
        lcm = a // x * b
        w = lcm % 2 ** 64
        if w >= 2 ** 63:
            w -= 2 ** 64
        # keep pairs whose lcm passes 2^63 and wraps to a small positive number
        if lcm > 2 ** 63 and 1 <= w <= 10 ** 17:
            break
else:
    k, a, b = any_size(), any_size(), any_size()
lines = [f"{q} {k} {a} {b}"]
for _ in range(q):
    if mode == "small":
        l = rng.randint(1, 60)
        r = l + rng.randint(0, 40)
    elif mode == "far":
        l = rng.randint(1, TOP)
        r = min(TOP, l + rng.randint(0, 60))
    elif mode == "starts":
        d = rng.choice([k, a, b])
        l = d * rng.randint(1, 40)
        r = l + rng.randint(0, 50)
    elif mode == "many":
        l = rng.randint(1, 999)
        r = rng.randint(l, 999)
    elif mode == "wrap":
        l = rng.randint(1, 10 ** 6)
        r = rng.randint(TOP - 10 ** 6, TOP)
    else:
        l, r = sorted((any_size(), any_size()))
    lines.append(f"{l} {r}")
print("\n".join(lines))
