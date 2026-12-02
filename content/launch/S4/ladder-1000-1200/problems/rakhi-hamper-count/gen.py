# Args: seed n maxa maxb k mode. Prints "n k", the n amounts a[i] per hamper, then the n stock
# amounts b[i].
# Size note: the statement allows n up to 10^5 and every value up to 10^9, but 2 * 10^5 values
# of 11 bytes would pass the 900 KB test cap. So the tests with n = 10^5 use maxa <= 9 and
# maxb <= 99999 (at most 8 bytes per item), and the tests with values near 10^9 keep n at most
# 3.5 * 10^4.
# Modes:
#   random - a[i] in 1..maxa, b[i] in 0..maxb
#   zero   - no stock at all: every hamper is bought
#   rich   - plenty of stock, k small: the answer is close to min(b[i] // a[i])
#   short  - random, but 1 item has almost no stock: buying for it decides everything
#   heavy  - a[i] = maxa for every item, b[i] small (big products a[i] * x)
#   exact  - built so that the answer x uses up k exactly
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxa, maxb, k = (int(v) for v in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

a = [rng.randint(1, maxa) for _ in range(n)]
if mode == "zero":
    b = [0] * n
elif mode == "rich":
    b = [rng.randint(maxb // 2, maxb) for _ in range(n)]
elif mode == "short":
    b = [rng.randint(0, maxb) for _ in range(n)]
    b[rng.randrange(n)] = 0
elif mode == "heavy":
    a = [maxa] * n
    b = [rng.randint(0, 9) for _ in range(n)]
elif mode == "exact":
    # Pick a target x, then stock so that the shortfall adds up to exactly k.
    x = rng.randint(1, max(1, maxb // max(1, maxa)))
    b = [min(maxb, a[i] * x) for i in range(n)]
    left = k
    order = list(range(n))
    rng.shuffle(order)
    for i in order:
        take = min(left, b[i], rng.randint(0, max(1, 2 * k // n + 1)))
        b[i] -= take
        left -= take
    k = k - left
else:
    b = [rng.randint(0, maxb) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
