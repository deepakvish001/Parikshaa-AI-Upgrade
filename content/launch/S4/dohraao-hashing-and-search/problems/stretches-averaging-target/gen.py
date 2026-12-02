# Args: seed n k mode. Prints one test: "n k", then the n ticket counts a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and a[i] <= 10^9, but 2 * 10^5 values with 10 digits
# are far over the 900 KB input cap. So the tests with n = 2 * 10^5 use 1-digit counts (or counts
# within 2 of a small k), and the tests with counts near 10^9 stop at n = 10^5 (mode pm) or
# n = 7 * 10^4 (mode big).
# mode (the ticket counts):
#   digit  - random in 0..9 (k is the given k, usually 0..9)
#   near   - k + a random number in -2..2, kept inside 0..10^9 (many stretches hit k exactly)
#   equal  - every count is k: every stretch averages k, n(n + 1) / 2 of them (the largest answer)
#   big    - random in 0..10^9
#   pm     - k - D, k or k + D with D = min(k, 10^9 - k): totals jump by D, so they pass 2^31 - 1
#   below  - random in 0..k - 1: every count is under k, the answer is 0
#   wrap   - k must be 0: blocks 10^9 10^9 10^9 10^9 294967296 (a block adds 2^32), with some 0s;
#            a 32-bit running total wraps back to the same value after every block
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "digit"
rng = random.Random(seed)
V = 10**9

if mode == "digit":
    a = [rng.randint(0, 9) for _ in range(n)]
elif mode == "near":
    a = [min(V, max(0, k + rng.randint(-2, 2))) for _ in range(n)]
elif mode == "equal":
    a = [k] * n
elif mode == "big":
    a = [rng.randint(0, V) for _ in range(n)]
elif mode == "pm":
    D = min(k, V - k)
    a = [k + D * rng.choice((-1, 0, 1)) for _ in range(n)]
elif mode == "below":
    a = [rng.randint(0, k - 1) for _ in range(n)]
elif mode == "wrap":
    a = []
    while len(a) < n:
        if rng.random() < 0.3:
            a.append(0)
        else:
            a.extend([V, V, V, V, 294967296])
    a = a[:n]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
