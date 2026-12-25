# Args: seed t n k maxv mode. Prints t test cases; each is "n k", then n prices.
# k = 0 means "pick k at random in 1..n - 1" for each case.
# Size note: the statement allows the sum of n up to 3 * 10^5 and prices up to 10^9, but
# 3 * 10^5 values of 11 bytes would pass the 900 KB test cap. So the tests with a total of
# 3 * 10^5 days use maxv = 9 (2 bytes per value; with rates 5..9 no night crashes), the tests
# with 2 * 10^5 days use maxv <= 999, and the tests with rates near 10^9 use at most 6 * 10^4 days.
# Modes:
#   random - every price uniform in 1..maxv (crashes are common)
#   calm   - every price in maxv // 2 + 1 .. maxv, so no night ever crashes
#   sparse - calm prices with a few crash nights placed at random
#   half   - calm prices, but some nights fall to exactly half (even price, then price / 2)
#   tail   - calm prices with 1 crash near the start only (the last long streak decides)
#   gap    - crashes placed so that exactly k - 1 or k calm nights lie between 2 of them, and many
#            nights fall to just above half (off-by-one window, rounded half, state not reset)
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
lo = maxv // 2 + 1


def calm_prices(m):
    return [rng.randint(lo, maxv) for _ in range(m)]


lines = [str(t)]
for _ in range(t):
    kk = k if k > 0 else rng.randint(1, n - 1)
    if mode == "calm":
        a = calm_prices(n)
    elif mode in ("sparse", "half", "tail"):
        a = calm_prices(n)
        if mode == "tail":
            spots = [rng.randint(0, min(n - 2, 3))]
        else:
            spots = [rng.randint(0, n - 2) for _ in range(max(1, n // 50))]
        for j in spots:
            if mode == "half":
                v = rng.randint(lo, maxv) // 2 * 2
                v = max(2, v)
                a[j], a[j + 1] = v, v // 2
            else:
                a[j + 1] = max(1, a[j] // rng.randint(2, 4))
    elif mode == "gap":
        a = calm_prices(n)
        j = rng.randint(0, 1)
        while j <= n - 2:
            a[j] = maxv
            a[j + 1] = maxv // 2 if rng.random() < 0.7 else maxv // 2 + 1
            j += max(2, kk + rng.randint(0, 1))
    else:
        a = [rng.randint(1, maxv) for _ in range(n)]
    lines.append(f"{n} {kk}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
