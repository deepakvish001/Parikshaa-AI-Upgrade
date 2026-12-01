# Args: seed t maxx mode. Prints one input: t tests "x k" with 1 <= x <= maxx, 2 <= k <= 10^9.
# Modes:
#   small  - k from 2 to 12: every kind of case (the brute checks these)
#   random - k anywhere from 2 to 10^9
#   oddlow - k odd and x odd with x < k: impossible although k is odd
#   evenodd- k even and x odd: impossible by parity
#   near   - x within 3 of k or of 2k
#   tiny   - k from 2 to 5 and x near maxx: answers near x / 2
#   mixed  - each test picks 1 of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxx = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
K = 10**9


def odd_upto(hi):
    return 2 * rng.randint(0, (hi - 1) // 2) + 1


def test(m):
    if m == "small":
        return rng.randint(1, maxx), rng.randint(2, 12)
    if m == "oddlow":
        k = odd_upto(min(K, maxx + 1))
        if k < 3:
            k = 3
        return odd_upto(k - 1), k
    if m == "evenodd":
        return odd_upto(maxx), 2 * rng.randint(1, K // 2)
    if m == "near":
        k = rng.randint(2, max(2, maxx // 2))
        x = rng.choice([k, 2 * k]) + rng.randint(-3, 3)
        return min(max(1, x), maxx), k
    if m == "tiny":
        return rng.randint(max(1, maxx - 1000), maxx), rng.randint(2, 5)
    return rng.randint(1, maxx), rng.randint(2, K)


lines = [str(t)]
for _ in range(t):
    m = rng.choice(["small", "oddlow", "evenodd", "near", "tiny", "random"]) if mode == "mixed" else mode
    x, k = test(m)
    lines.append(f"{x} {k}")
print("\n".join(lines))
