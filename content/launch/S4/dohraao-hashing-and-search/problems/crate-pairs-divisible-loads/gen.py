# Args: seed n k mode vmax. Prints one test: "n k", then the n crate loads.
# Size note: the stated limits are n <= 2 * 10^5 and loads up to 10^9, but 2 * 10^5 loads of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use loads of
# at most 3 digits (vmax <= 999), and the tests with 10-digit loads stop at about 7 * 10^4 crates.
# mode (loads are always between 1 and vmax):
#   distinct - (k >= 2, vmax >= k - 1) pairs r, k - r with many different r: thousands of remainders, so
#             searching the list of remainders for each partner is too slow
#   rand    - uniform random loads
#   rem     - loads built from a few chosen remainders, so many crates can pair up
#   nomatch - every load leaves remainder 1 (k >= 3): no 2 crates fit together, 0 pairs
#   zero    - every load is a multiple of k: they pair among themselves
#   half    - k is even and every load leaves remainder k / 2
#   lopsided - many crates of remainder 1, few of remainder k - 1, plus random ones
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
vmax = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)


def with_rem(r):
    # a random load in 1..vmax that leaves remainder r (needs r <= vmax, and k <= vmax when r = 0)
    top = (vmax - r) // k
    lo = 1 if r == 0 else 0
    return r + k * rng.randint(lo, max(lo, top))


if mode == "rand":
    w = [rng.randint(1, vmax) for _ in range(n)]
elif mode == "rem":
    rems = [rng.randrange(k) for _ in range(rng.randint(1, 4))]
    rems += [(k - r) % k for r in rems]
    w = [with_rem(rng.choice(rems)) for _ in range(n)]
elif mode == "nomatch":
    w = [with_rem(1) for _ in range(n)]
elif mode == "zero":
    w = [with_rem(0) for _ in range(n)]
elif mode == "half":
    w = [with_rem(k // 2) for _ in range(n)]
elif mode == "lopsided":
    w = []
    for _ in range(n):
        x = rng.randint(1, 10)
        w.append(with_rem(1) if x <= 6 else with_rem(k - 1) if x == 7 else rng.randint(1, vmax))
elif mode == "distinct":
    w = []
    while len(w) + 1 < n:
        r = rng.randint(max(1, k - vmax), min(vmax, k - 1))
        w += [r, k - r]
    w += [with_rem(1)] * (n - len(w))
    rng.shuffle(w)
else:
    raise SystemExit("unknown mode " + mode)

assert all(1 <= x <= 10**9 for x in w)
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, w)) + "\n")
