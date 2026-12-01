# Args: seed t nlo nhi kmode. Prints one test: t, then t lines "n k".
# Each n is random in nlo..nhi. Cases stop early if the next n would push the total of n
# past 10^5 (the stated limit), so t can come out smaller than asked; the first line is the
# real count.
# kmode (how k is chosen for each n, always 1 <= k <= n - 1):
#   rand  - uniform in 1..n-1
#   one   - k = 1 (only the hop 1: a sorted walk)
#   max   - k = n - 1 (every hop different: the whole walk is a zig-zag)
#   half  - k = n // 2
#   small - k in 1..3
#   big   - k in n-3..n-1
#   mixed - cycles through one, max, half, rand
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
kmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
LIMIT = 10**5


def pick_k(n, i):
    mode = kmode
    if mode == "mixed":
        mode = ["one", "max", "half", "rand"][i % 4]
    if mode == "one":
        return 1
    if mode == "max":
        return n - 1
    if mode == "half":
        return max(1, n // 2)
    if mode == "small":
        return rng.randint(1, min(3, n - 1))
    if mode == "big":
        return rng.randint(max(1, n - 3), n - 1)
    if mode == "rand":
        return rng.randint(1, n - 1)
    raise SystemExit("unknown kmode " + mode)


cases = []
total = 0
for i in range(t):
    n = rng.randint(nlo, nhi)
    if total + n > LIMIT:
        break
    total += n
    cases.append((n, pick_k(n, i)))
lines = [str(len(cases))] + [f"{n} {k}" for n, k in cases]
sys.stdout.write("\n".join(lines) + "\n")
