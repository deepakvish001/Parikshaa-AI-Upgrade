import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   over: halves with a small fee, answers beyond 32 bits
#   stop: halves with a large fee, trading must stop part way
#   edge: thirds and quarters where the fee ends the trading early
#   unit: parts that add up to the coupon, only rounding matters
#   many: many different coupon numbers
if isinstance(A[1], str):
    mode = A[1]
    n = rng.randint(9 * 10**8, 10**9)
    a, b, c, f = 2, 2, 2, rng.randint(1, 20)
    if mode == "stop":
        f = rng.randint(10**5, 10**6)
    elif mode == "edge":
        a, b, c = 2, 3, 4
        f = n // 12 // rng.randint(100, 1000)
    elif mode == "unit":
        a, b, c, f = 2, 3, 6, 0
    elif mode == "many":
        a, b, c = 5, 3, 2
    print(n, a, b, c, f)
    sys.exit()

n, a, b, c, f = A[1], A[2], A[3], A[4], A[5]
print(n, a, b, c, f)
