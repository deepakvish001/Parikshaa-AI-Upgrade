# Args: seed n m mode. Prints one test: n and m, the n carton sizes, the m prices. Needs n * m <= 60000.
# Modes:
#   small  - sizes and prices 1..20 (the brute checks these)
#   random - sizes and prices 1..10^6
#   big    - sizes and prices close to 10^6: every product is close to 10^12 and overflows a 32-bit int
#   max    - every size and price is 10^6: every cell is 1000000000000, the longest output
#   mixed  - half the values are 1..9, half close to 10^6: short and long numbers in the same row
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
assert 1 <= n and 1 <= m and n * m <= 60000
rng = random.Random(seed)
M = 10**6


def value():
    if mode == "small":
        return rng.randint(1, 20)
    if mode == "big":
        return rng.randint(M - 1000, M)
    if mode == "max":
        return M
    if mode == "mixed":
        return rng.randint(1, 9) if rng.random() < 0.5 else rng.randint(M - 1000, M)
    return rng.randint(1, M)


a = [value() for _ in range(n)]
b = [value() for _ in range(m)]
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
