# Args: seed n mode. Prints one test: n, then the n day entries.
# Modes:
#   small  - entries -9..9 (0 allowed): many ties for the best balance (the brute checks these)
#   random - entries -10^9..10^9
#   neg    - every entry -10^9..-1: every balance is below 0, so the best is a negative number
#   ties   - the balance climbs to the same peak again and again, and the last day is a peak too
#   rise   - every entry 1..10^9: a new best on every day, the best is on the last day
#   big    - every entry close to 10^9: the balance passes 2^31 after 3 days and reaches 10^13
#   max    - every entry -10^9: the longest numbers, down to -10^13
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9
x = []
if mode == "small":
    x = [rng.randint(-9, 9) for _ in range(n)]
elif mode == "neg":
    x = [-rng.randint(1, B) for _ in range(n)]
elif mode == "rise":
    x = [rng.randint(1, B) for _ in range(n)]
elif mode == "big":
    x = [rng.randint(B - 1000, B) for _ in range(n)]
elif mode == "max":
    x = [-B] * n
elif mode == "ties":
    peak = rng.randint(1, B)
    bal = 0
    for i in range(n):
        if i == n - 1 or rng.random() < 0.3:
            step = peak - bal
        else:
            # stay at or above peak - 10^9, so the climb back is never more than 10^9
            step = -rng.randint(0, min(B, bal - (peak - B)))
        x.append(step)
        bal += step
else:
    x = [rng.randint(-B, B) for _ in range(n)]
print(n)
print(" ".join(map(str, x)))
