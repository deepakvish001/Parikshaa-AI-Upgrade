import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n gap k longest [mode]. Modes: cheaplong (the longer the pass, the cheaper),
# exact (the next travel day is often exactly one pass length later), far (travel days
# end near 10^9 and every gap is huge).
n, gap, k, longest = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else "random"
lengths = rng.sample(range(1, longest + 1), k)
lengths.sort()
prices, price = [], rng.randint(1, 20)
for _ in range(k):
    prices.append(min(price, 10000))
    price += rng.randint(1, 2 * price)
if mode == "cheaplong":
    prices.reverse()
elif mode == "exact":
    prices = [100 * (j + 2) for j in range(k)]
kinds = list(zip(lengths, prices))
rng.shuffle(kinds)
days, d = [], 0
if mode == "far":
    d = 10 ** 9 - n * gap
for _ in range(n):
    d += rng.choice(lengths) if mode == "exact" else rng.randint(1, gap)
    days.append(d)
print(n, k)
for length, cost in kinds:
    print(length, cost)
print(*days)
