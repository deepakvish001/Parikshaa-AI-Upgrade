import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n mode. mode: small, big, tiny, half (k = n / 2, large prices), equal (one
# price, more than 2^31 hampers), ends (lo = hi = a total that many sets reach),
# extreme (k near n or very small, range is one end of all totals).
n, mode = A[1], A[2]
if mode == "equal":
    p = rng.randint(1, 10**9)
    k = n // 2 + rng.choice([-1, 0, 1])
    print(n, k, k * p, k * p)
    print(*[p] * n)
    sys.exit()
if mode == "ends":
    price = arr(n, 1, 6)
    k = rng.randint(n // 3, 2 * n // 3)
    pick = sum(rng.sample(price, k))
    print(n, k, pick, pick + rng.choice([0, 0, 1]))
    print(*price)
    sys.exit()
if mode == "extreme":
    price = arr(n, 9 * 10**8, 10**9)
    k = rng.choice([2, n - 2, n - 3])
    got = sorted(price)
    if rng.random() < 0.5:
        print(n, k, sum(got[:k]), sum(got[:k + 1]) - got[0])
    else:
        print(n, k, sum(got[-k:]) - got[-1] + got[-k - 1], sum(got[-k:]))
    print(*price)
    sys.exit()
k = rng.randint(1, n)
if mode == "tiny":
    price = arr(n, 1, 8)
elif mode == "big":
    price = arr(n, 9 * 10**8, 10**9)
else:
    price = arr(n, 1, 1000)
if mode == "half":
    k = n // 2
    price = arr(n, 9 * 10**8, 10**9)
pick = sum(rng.sample(price, k))
lo = max(0, pick - rng.randint(0, max(1, pick // 8)))
hi = pick + rng.randint(0, max(1, pick // 8))
print(n, k, lo, hi)
print(*price)
