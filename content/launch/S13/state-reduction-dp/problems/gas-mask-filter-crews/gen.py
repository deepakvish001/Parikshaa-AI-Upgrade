import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, how, money = A[1], A[2], A[3], A[4]
full = (1 << k) - 1
if how == "clean":
    gas = [0] * n
elif how == "same":
    gas = [full] * n
elif how == "rare":
    gas = [1 << rng.randrange(k) if rng.random() < 0.15 else 0 for _ in range(n)]
elif how == "single":
    gas = [1 << rng.randrange(k) for _ in range(n)]
elif how == "blocks":
    # stretches that keep their own few kinds
    gas = []
    while len(gas) < n:
        own = rng.randint(0, full) & rng.randint(0, full)
        for _ in range(rng.randint(1, max(2, int(n ** 0.5)))):
            gas.append(own if rng.random() < 0.7 else own & rng.randint(0, full))
    gas = gas[:n]
elif how == "nested":
    # kinds come one after another and leave in the opposite order
    gas = []
    while len(gas) < n:
        wide = rng.randint(1, max(1, min(n, 40) // k))
        steps = list(range(1, k + 1)) + list(range(k, -1, -1))
        for s in steps:
            gas += [(1 << s) - 1] * wide
    gas = gas[:n]
elif how == "turns":
    # one kind after the other, round and round
    wide = max(1, n // (3 * k))
    gas = [1 << (i // wide % k) for i in range(n)]
elif how == "falling":
    # each kind is met for the last time at a different place
    gas = [full >> min(k, i * (k + 1) // n) for i in range(n)]
elif how == "rising":
    gas = [full >> min(k, (n - 1 - i) * (k + 1) // n) for i in range(n)]
else:
    gas = arr(n, 0, full)
if money == "tiny":
    price = sorted(arr(k + 1, 0, 3))
    setup = rng.randint(0, 4)
elif money == "free":
    price = sorted(arr(k + 1, 0, 9))
    setup = 0
elif money == "flat":
    price = [5] * (k + 1)
    setup = rng.randint(1, 9)
elif money == "steps":
    price = sorted(rng.choice([1, 1, 10, 30]) for _ in range(k + 1))
    setup = rng.randint(5, 60)
elif money == "line":
    price = [2 * f + 1 for f in range(k + 1)]
    setup = rng.randint(3, 25)
elif money == "huge":
    price = [10**6 - (k - f) for f in range(k + 1)]
    setup = 10**9
elif money == "dear":
    price = [f * 10**6 // k for f in range(k + 1)]
    setup = 10**9 - rng.randint(0, 9)
else:
    price = sorted(arr(k + 1, 0, 10**6))
    setup = rng.randint(0, 10**8)
print(n, k, setup)
print(*price)
print(*gas)
