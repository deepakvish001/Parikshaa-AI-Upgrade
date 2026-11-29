# Args: seed n q mode. Prints one test: n prices, then q questions k (1 <= k <= n).
# Modes:
#   small  - prices 1..20, so many prices repeat (the brute checks these)
#   random - prices 1..10^9
#   digits - prices with 1 to 10 digits, spread evenly over the digit counts (breaks a sort by text)
#   dup    - only 3 different prices
#   sorted - prices already from cheap to dear
#   rev    - prices from dear to cheap
#   ends   - random prices; every question asks k = 1 or k = n
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def price():
    if mode == "small":
        return rng.randint(1, 20)
    if mode == "digits":
        d = rng.randint(1, 10)
        return 10 ** 9 if d == 10 else rng.randint(10 ** (d - 1), 10 ** d - 1)
    if mode == "dup":
        return rng.choice([7, 70000, 999999999])
    return rng.randint(1, 10 ** 9)


prices = [price() for _ in range(n)]
if mode == "sorted":
    prices.sort()
elif mode == "rev":
    prices.sort(reverse=True)
if mode == "ends":
    ks = [rng.choice([1, n]) for _ in range(q)]
else:
    ks = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(" ".join(map(str, prices)))
print("\n".join(map(str, ks)))
