# Args: seed t total [mode]. Prints t coupon lines "s k" whose lengths add up to total (at most 200000).
# s never starts with 0 (unless it is just 0). Modes:
#   random   random digits, k random in 0..n (default)
#   asc      digits that never go down: every strike comes from the tail cut
#   zeros    many zeros: striking the first digits leaves leading zeros
#   desc     digits that never go up: k strikes at the front
#   full     k = n or k = n - 1: nothing or one digit left
#   anti     1111...9999...0000 with k = the number of 9s: one-at-a-time striking scans far every round
#   small    random digits from only 1..3: many equal digits
#   saw      56789 0 repeated, k = the number of digits above 0 minus a few: one small digit must strike many
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
total = min(total, 200000)

sizes = [1] * t
for _ in range(total - t):
    sizes[rng.randrange(t)] += 1


def coupon(n):
    if mode == "anti":
        a = n // 2
        b = n // 4
        c = n - a - b
        return "1" * a + "9" * b + "0" * c, b
    if mode == "saw":
        s = ("567890" * (n // 6 + 1))[:n]
        return s, max(0, n - s.count("0") - rng.randint(0, min(3, n - s.count("0"))))
    if mode == "asc":
        d = sorted(rng.choice("123456789") for _ in range(n))
        return "".join(d), rng.randint(0, n)
    if mode == "desc":
        d = sorted((rng.choice("0123456789") for _ in range(n - 1)), reverse=True)
        return rng.choice("9") + "".join(d), rng.randint(0, n)
    if mode == "zeros":
        d = [rng.choice("1234567890000000") for _ in range(n)]
    elif mode == "small":
        d = [rng.choice("123") for _ in range(n)]
    else:
        d = [rng.choice("0123456789") for _ in range(n)]
    if d[0] == "0":
        d[0] = rng.choice("123456789") if n > 1 else rng.choice("0123456789")
    s = "".join(d)
    if mode == "full":
        return s, rng.choice([n, n - 1])
    if mode == "zeros":
        return s, rng.randint(1, max(1, n // 3))
    return s, rng.randint(0, n)


lines = [str(t)]
for n in sizes:
    s, k = coupon(n)
    lines.append(f"{s} {k}")
print("\n".join(lines))
