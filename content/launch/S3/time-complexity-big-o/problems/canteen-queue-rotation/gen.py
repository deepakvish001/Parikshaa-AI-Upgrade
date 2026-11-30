# Args: seed n vmax kmode. Prints one test: n tokens in 1..vmax and a k chosen by kmode.
# kmode: small (k in 0..3n), huge (k in 0..10^18), max (k = 10^18), zero (k = 0), multiple (k = m * n),
# worst (k mod n = n - 1, the most one-by-one moves), border (k just above 2^31 - 1).
# Keep n * (digits of vmax + 1) under 1 MiB: n = 10^5 needs vmax ≤ 10^8.
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
kmode = args[3] if len(args) > 3 else "huge"
rng = random.Random(seed)
a = [rng.randint(1, vmax) for _ in range(n)]
top = 10**18
if kmode == "small":
    k = rng.randint(0, 3 * n)
elif kmode == "max":
    k = top
elif kmode == "zero":
    k = 0
elif kmode == "multiple":
    k = n * rng.randint(0, top // n)
elif kmode == "worst":
    m = rng.randint(0, (top - (n - 1)) // n)
    k = m * n + n - 1
elif kmode == "border":
    k = 2**31 + rng.randint(0, 10**6)
else:
    k = rng.randint(0, top)
print(n, k)
print(" ".join(map(str, a)))
