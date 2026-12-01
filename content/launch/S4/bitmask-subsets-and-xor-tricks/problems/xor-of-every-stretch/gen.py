# Generator for xor-of-every-stretch. stdin: seed t total mode [bits]
# The statement allows codes up to 2^30 - 1 and a total n of 2 * 10^5. At 11 bytes per code
# that is 2.2 MB, above the 900 KB cap, so the longest tests use short codes (bits = 9 or 10,
# at most 4 bytes each). Tests with codes near 2^30 are shorter (total n up to about 7 * 10^4).
#   t      - the number of days (at least 1)
#   total  - the total n over all days (at least t)
#   bits   - codes are below 2^bits (default 30)
# modes (how the total is split into days):
#   rand     - random sizes
#   one      - 1 day with all of it (t is ignored)
#   ones     - every day has n = 1 (total is ignored, total = t)
#   small    - sizes 1 to 6
#   even     - every day has an even n (the odd places trap)
#   odd      - every day has an odd n (the pairs trap)
#   top      - random sizes, every code has bit 29 set
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
bits = int(args[4]) if len(args) > 4 else 30
rng = random.Random(seed)
M = (1 << bits) - 1


def split(t, total):
    cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
    sizes, last = [], 0
    for c in cuts + [total]:
        sizes.append(c - last)
        last = c
    return sizes


if mode == "one":
    sizes = [total]
elif mode == "ones":
    sizes = [1] * t
elif mode == "small":
    sizes = [rng.randint(1, 6) for _ in range(t)]
elif mode in ("even", "odd"):
    want = 0 if mode == "even" else 1
    sizes = []
    for s in split(t, total):
        if s % 2 != want:
            s = s + 1 if s == 1 or rng.random() < 0.5 else s - 1
        sizes.append(s)
elif mode in ("rand", "top"):
    sizes = split(t, total)
else:
    raise SystemExit("unknown mode " + mode)
lines = [str(len(sizes))]
for n in sizes:
    if mode == "top":
        a = [(1 << 29) | rng.randint(0, (1 << 29) - 1) for _ in range(n)]
    else:
        a = [rng.randint(0, M) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, a)))
sys.stdout.write("\n".join(lines) + "\n")
